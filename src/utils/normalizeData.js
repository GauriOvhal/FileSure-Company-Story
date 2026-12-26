const UNIT_TO_INR = Object.freeze({
  rupees: 1,
  lakhs: 100_000,
  crores: 10_000_000,
})

const ACCOUNT_FORM = 'accounts'

export function normalizeDate(value) {
  if (typeof value !== 'string') return null

  let year
  let month
  let day
  let match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)

  if (match) {
    year = Number(match[1])
    month = Number(match[2])
    day = Number(match[3])
  } else {
    match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value)
    if (!match) return null
    day = Number(match[1])
    month = Number(match[2])
    year = Number(match[3])
  }

  const date = new Date(Date.UTC(year, month - 1, day))
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null
  }

  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}

export function normalizeMoneyToINR(value, unit) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null
  const multiplier = UNIT_TO_INR[String(unit).trim().toLowerCase()]
  if (multiplier === undefined) return null
  const amountInr = value * multiplier
  return Number.isFinite(amountInr) ? amountInr : null
}

export function isSupportedUnit(unit) {
  return Object.hasOwn(UNIT_TO_INR, String(unit).trim().toLowerCase())
}

export function parseFinancialYear(value) {
  if (typeof value !== 'string') return null
  const match = /^(\d{4})-(\d{2})$/.exec(value)
  if (!match) return null

  const startYear = Number(match[1])
  const endYear = Number(match[2])
  if ((startYear + 1) % 100 !== endYear) return null
  return startYear
}

function isAccounts(record) {
  return isPlainRecord(record) &&
    String(record.form).trim().toLowerCase() === ACCOUNT_FORM
}

function isPlainRecord(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return false
  }
  const prototype = Object.getPrototypeOf(value)
  return prototype === Object.prototype || prototype === null
}

function malformedRecordReason(raw) {
  if (!isPlainRecord(raw)) {
    return 'Filing record must be a non-null JSON object.'
  }
  if (typeof raw.id !== 'string' || raw.id.trim() === '') {
    return 'Filing record must have a non-empty string ID.'
  }
  if (typeof raw.form !== 'string' || raw.form.trim() === '') {
    return 'Filing record must have a non-empty string form.'
  }
  return null
}

function normalizeFiling(raw, originalIndex) {
  const malformedReason = malformedRecordReason(raw)
  const canReadFields = isPlainRecord(raw)
  const isAccountRecord = malformedReason === null && isAccounts(raw)
  const financialValuesInr = {}

  for (const key of ['capital_inr', 'raised_inr', 'amount_inr']) {
    if (canReadFields && Object.hasOwn(raw, key)) {
      financialValuesInr[key] = normalizeMoneyToINR(raw[key], 'rupees')
    }
  }

  if (isAccountRecord) {
    financialValuesInr.revenue = normalizeMoneyToINR(raw.revenue, raw.unit)
    financialValuesInr.profit = normalizeMoneyToINR(raw.profit, raw.unit)
  }

  return {
    raw,
    originalIndex,
    malformedReason,
    filedDate: canReadFields ? normalizeDate(raw.filed) : null,
    financialValuesInr,
    revenueInr: isAccountRecord ? financialValuesInr.revenue : null,
    profitInr: isAccountRecord ? financialValuesInr.profit : null,
  }
}

export function normalizeFilings(records) {
  if (!Array.isArray(records)) {
    throw new TypeError('Expected filings to be an array.')
  }

  // Keep the source objects and array order intact; normalized values live beside them.
  return records.map(normalizeFiling)
}

function sortObjectKeys(value) {
  if (Array.isArray(value)) return value.map(sortObjectKeys)
  if (value === null || typeof value !== 'object') return value

  return Object.keys(value)
    .sort()
    .reduce((sorted, key) => {
      sorted[key] = sortObjectKeys(value[key])
      return sorted
    }, {})
}

function filingFingerprint(record) {
  if (!isPlainRecord(record.raw)) {
    return JSON.stringify(sortObjectKeys(record.raw))
  }

  const comparable = { ...record.raw }
  const normalizedFiledDate = normalizeDate(record.raw.filed)
  if (normalizedFiledDate !== null) comparable.filed = normalizedFiledDate
  return JSON.stringify(sortObjectKeys(comparable))
}

function getFilingId(record) {
  return isPlainRecord(record.raw) && record.raw.id != null
    ? String(record.raw.id)
    : null
}

export function findExactDuplicateGroups(normalizedRecords) {
  const groups = new Map()

  for (const record of normalizedRecords) {
    const fingerprint = filingFingerprint(record)
    const group = groups.get(fingerprint) ?? []
    group.push(record)
    groups.set(fingerprint, group)
  }

  return [...groups.values()]
    .filter((records) => records.length > 1)
    .map((records) => ({
      records,
      filingIds: records.map(getFilingId).filter((id) => id !== null),
      duplicateCount: records.length - 1,
    }))
}

export function canonicalizeFilings(sourceRecords) {
  const normalizedRecords = normalizeFilings(sourceRecords)
  const firstByFingerprint = new Map()
  const canonicalRecords = []
  const duplicates = []
  const recordMappings = []

  for (const record of normalizedRecords) {
    const fingerprint = filingFingerprint(record)
    const canonical = firstByFingerprint.get(fingerprint)
    const filingId = getFilingId(record)

    if (canonical) {
      duplicates.push({
        originalIndex: record.originalIndex,
        canonicalOriginalIndex: canonical.originalIndex,
        filingId,
        record: record.raw,
        canonicalRecord: canonical.raw,
      })
      recordMappings.push({
        originalIndex: record.originalIndex,
        canonicalOriginalIndex: canonical.originalIndex,
        filingId,
        isDuplicate: true,
        record: record.raw,
      })
      continue
    }

    firstByFingerprint.set(fingerprint, record)
    canonicalRecords.push(record)
    recordMappings.push({
      originalIndex: record.originalIndex,
      canonicalOriginalIndex: record.originalIndex,
      filingId,
      isDuplicate: false,
      record: record.raw,
    })
  }

  return {
    originalRecords: sourceRecords.slice(),
    normalizedRecords,
    canonicalRecords,
    duplicates,
    recordMappings,
  }
}

export function findConflictingDuplicateIdGroups(normalizedRecords) {
  const recordsById = new Map()
  for (const record of normalizedRecords) {
    if (!isPlainRecord(record.raw) || record.raw.id == null) continue
    const id = String(record.raw.id)
    const records = recordsById.get(id) ?? []
    records.push(record)
    recordsById.set(id, records)
  }

  return [...recordsById.entries()]
    .filter(([, records]) => (
      records.length > 1 &&
      new Set(records.map(filingFingerprint)).size > 1
    ))
    .map(([id, records]) => ({
      id,
      records,
      filingIds: records.map(({ raw }) => String(raw.id)),
    }))
}

export function selectPrimaryAccounts(normalizedRecords) {
  const byFinancialYear = new Map()
  for (const record of normalizedRecords) {
    if (
      record.malformedReason !== null ||
      !isAccounts(record.raw) ||
      parseFinancialYear(record.raw.financial_year) === null
    ) {
      continue
    }

    const year = record.raw.financial_year
    const candidates = byFinancialYear.get(year) ?? []
    candidates.push(record)
    byFinancialYear.set(year, candidates)
  }

  return [...byFinancialYear.entries()]
    .map(([financialYear, records]) => {
      const explicitlyRevised = records.filter(({ raw }) =>
        /\brevised\b/i.test(String(raw.note ?? '')),
      )
      const candidates = explicitlyRevised.length > 0 ? explicitlyRevised : records
      candidates.sort((left, right) => {
        const dateOrder = (left.filedDate ?? '').localeCompare(right.filedDate ?? '')
        return dateOrder || left.originalIndex - right.originalIndex
      })
      return { ...candidates[candidates.length - 1], financialYear }
    })
    .sort((left, right) =>
      parseFinancialYear(left.financialYear) - parseFinancialYear(right.financialYear),
    )
}
