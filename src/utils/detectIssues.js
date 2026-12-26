import {
  findConflictingDuplicateIdGroups,
  findExactDuplicateGroups,
  isSupportedUnit,
  normalizeFilings,
  parseFinancialYear,
  selectPrimaryAccounts,
} from './normalizeData.js'

const LARGE_REVENUE_CHANGE_RATIO = 10
const MONEY_FIELDS_INR = ['capital_inr', 'raised_inr', 'amount_inr']
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
const FISCAL_MONTH_NAMES = [
  'April', 'May', 'June', 'July', 'August', 'September',
  'October', 'November', 'December', 'January', 'February', 'March',
]

function fiscalMonthIndex(month) {
  return month >= 4 ? month - 3 : month + 9
}

function median(values) {
  const sorted = [...values].sort((left, right) => left - right)
  const middle = Math.floor(sorted.length / 2)
  return sorted.length % 2 === 0
    ? (sorted[middle - 1] + sorted[middle]) / 2
    : sorted[middle]
}

function filingIds(records) {
  return records
    .map(({ raw }) => (
      raw !== null &&
      typeof raw === 'object' &&
      !Array.isArray(raw) &&
      raw.id != null
        ? String(raw.id)
        : null
    ))
    .filter((id) => id !== null)
}

function isAccount(record) {
  return record.malformedReason === null &&
    String(record.raw.form).trim().toLowerCase() === 'accounts'
}

function isLoanForm(record, form) {
  return record.malformedReason === null &&
    String(record.raw.form).trim().toLowerCase() === form
}

export function detectIssues(sourceRecords) {
  const records = normalizeFilings(sourceRecords)
  const issues = []

  for (const record of records) {
    if (record.malformedReason !== null) {
      issues.push({
        type: 'malformed-record',
        severity: 'error',
        filingIds: filingIds([record]),
        recordIndexes: [record.originalIndex],
        explanation: record.malformedReason,
      })
    }
  }

  for (const group of findExactDuplicateGroups(records)) {
    issues.push({
      type: 'duplicate-filing',
      severity: 'warning',
      filingIds: group.filingIds,
      explanation: `Found ${group.duplicateCount} exact duplicate record(s) after normalizing supported filing dates. Both copies remain listed in the filing history.`,
    })
  }

  for (const group of findConflictingDuplicateIdGroups(records)) {
    issues.push({
      type: 'conflicting-duplicate-id',
      severity: 'warning',
      filingIds: group.filingIds,
      explanation: `Filing ID ${group.id} is reused by records with different data.`,
    })
  }

  const accounts = records.filter(isAccount)
  for (const record of records) {
    if (record.malformedReason === null && record.filedDate === null) {
      issues.push({
        type: 'invalid-date',
        severity: 'error',
        filingIds: filingIds([record]),
        explanation: `Filing date "${String(record.raw.filed ?? '')}" is not a valid supported date (YYYY-MM-DD or DD/MM/YYYY).`,
      })
    }
  }

  for (const record of accounts) {
    if (!isSupportedUnit(record.raw.unit)) {
      issues.push({
        type: 'unsupported-unit',
        severity: 'error',
        filingIds: filingIds([record]),
        explanation: `Accounts filing uses unsupported or missing unit "${String(record.raw.unit ?? '')}"; amounts were not converted.`,
      })
    }

    for (const field of ['revenue', 'profit']) {
      const value = record.raw[field]
      const normalizedValue = field === 'revenue' ? record.revenueInr : record.profitInr
      if (
        typeof value !== 'number' ||
        !Number.isFinite(value) ||
        (isSupportedUnit(record.raw.unit) && normalizedValue === null) ||
        (field === 'revenue' && value < 0)
      ) {
        issues.push({
          type: 'invalid-financial-value',
          severity: 'error',
          filingIds: filingIds([record]),
          explanation: `Accounts filing has an invalid ${field} value. Profit may be negative; revenue must be a finite, non-negative number.`,
        })
      }
    }
  }

  for (const record of records) {
    if (record.malformedReason !== null) continue
    for (const field of MONEY_FIELDS_INR) {
      if (
        Object.hasOwn(record.raw, field) &&
        (typeof record.raw[field] !== 'number' ||
          !Number.isFinite(record.raw[field]) ||
          record.raw[field] < 0)
      ) {
        issues.push({
          type: 'invalid-financial-value',
          severity: 'error',
          filingIds: filingIds([record]),
          explanation: `Filing has an invalid ${field} value; INR amounts must be finite and non-negative.`,
        })
      }
    }
  }

  const primaryAccounts = selectPrimaryAccounts(records)
  const primaryByYear = new Map(
    primaryAccounts.map((record) => [record.financialYear, record]),
  )
  const availableYears = [...primaryByYear.keys()]
    .map((financialYear) => ({
      financialYear,
      startYear: parseFinancialYear(financialYear),
      record: primaryByYear.get(financialYear),
    }))
    .sort((left, right) => left.startYear - right.startYear)

  for (let index = 1; index < availableYears.length; index += 1) {
    const previous = availableYears[index - 1]
    const current = availableYears[index]
    for (let missingYear = previous.startYear + 1; missingYear < current.startYear; missingYear += 1) {
      const missingFinancialYear = `${missingYear}-${String((missingYear + 1) % 100).padStart(2, '0')}`
      issues.push({
        type: 'missing-financial-year',
        severity: 'warning',
        financialYear: missingFinancialYear,
        filingIds: filingIds([previous.record, current.record]),
        explanation: `No Accounts filing is present for FY${missingFinancialYear} between the adjacent available financial years. The missing year is not treated as zero.`,
      })
    }
  }

  const accountsByYear = new Map()
  for (const record of accounts) {
    const year = record.raw.financial_year
    if (parseFinancialYear(year) === null) continue
    const yearRecords = accountsByYear.get(year) ?? []
    yearRecords.push(record)
    accountsByYear.set(year, yearRecords)
  }

  for (const [financialYear, yearRecords] of accountsByYear) {
    const revisedRecords = yearRecords.filter(({ raw }) =>
      /\brevised\b/i.test(String(raw.note ?? '')),
    )
    if (revisedRecords.length === 0) continue

    const primary = primaryByYear.get(financialYear)
    issues.push({
      type: 'revised-accounts',
      severity: 'info',
      financialYear,
      filingIds: filingIds(yearRecords),
      primaryFilingId: primary?.raw.id == null ? null : String(primary.raw.id),
      explanation: `FY${financialYear} includes an explicitly revised Accounts filing. It is used for analysis, and earlier filings are still shown.`,
    })
  }

  const annualReturnYears = new Set(
    records
      .filter((record) =>
        record.malformedReason === null &&
        String(record.raw.form).trim().toLowerCase() === 'annual return' &&
        parseFinancialYear(record.raw.financial_year) !== null,
      )
      .map((record) => record.raw.financial_year),
  )

  for (const record of primaryAccounts) {
    if (annualReturnYears.has(record.financialYear)) continue
    issues.push({
      type: 'annual-return-not-found',
      severity: 'info',
      financialYear: record.financialYear,
      filingIds: filingIds([record]),
      explanation: `An Annual Return for FY${record.financialYear} was not found in this data. This does not establish whether one was filed elsewhere.`,
    })
  }

  const firstAccounts = [...accountsByYear.values()]
    .map((yearRecords) => yearRecords
      .filter((record) => record.filedDate !== null)
      .sort((left, right) =>
        left.filedDate.localeCompare(right.filedDate) ||
        left.originalIndex - right.originalIndex,
      )[0])
    .filter(Boolean)
  const firstFilingMonths = firstAccounts
    .map((record) => fiscalMonthIndex(Number(record.filedDate.slice(5, 7))))
  if (firstFilingMonths.length > 0) {
    // The median keeps a single late filing from shifting the usual-month baseline.
    const usualFiscalMonth = Math.round(median(firstFilingMonths))
    for (const record of firstAccounts) {
      const month = Number(record.filedDate.slice(5, 7))
      const filingFiscalMonth = fiscalMonthIndex(month)
      const monthsLater = filingFiscalMonth - usualFiscalMonth
      if (monthsLater < 2) continue

      const filingYear = record.filedDate.slice(0, 4)
      const financialYear = record.raw.financial_year
      issues.push({
        type: 'late-accounts-filing',
        severity: 'warning',
        financialYear,
        filingIds: filingIds([record]),
        explanation: `The FY${financialYear} Accounts filing was dated ${MONTH_NAMES[month - 1]} ${filingYear}, ${monthsLater} months after the usual Accounts month of ${FISCAL_MONTH_NAMES[usualFiscalMonth - 1]}. The usual month is the median of first Accounts filing dates in this data; this is a timing pattern, not a compliance conclusion.`,
      })
    }
  }

  const loansByIdentity = new Map()
  for (const record of records) {
    const form = isLoanForm(record, 'loan registered')
      ? 'registered'
      : isLoanForm(record, 'loan repaid')
        ? 'repaid'
        : null
    if (form === null) continue

    const lender = typeof record.raw.lender === 'string'
      ? record.raw.lender.trim()
      : ''
    const amount = record.raw.amount_inr
    if (
      lender === '' ||
      typeof amount !== 'number' ||
      !Number.isFinite(amount) ||
      amount < 0
    ) {
      issues.push({
        type: 'unresolved-loan-match',
        severity: 'info',
        filingIds: filingIds([record]),
        explanation: 'Loan filing could not be matched by both lender and a finite non-negative amount_inr; no chronology conclusion was drawn.',
      })
      continue
    }

    const identity = JSON.stringify([lender, amount])
    const group = loansByIdentity.get(identity) ?? {
      registered: [],
      repaid: [],
    }
    group[form].push(record)
    loansByIdentity.set(identity, group)
  }

  for (const group of loansByIdentity.values()) {
    if (group.registered.length === 0 || group.repaid.length === 0) continue
    if (group.registered.length !== 1 || group.repaid.length !== 1) {
      issues.push({
        type: 'ambiguous-loan-match',
        severity: 'warning',
        filingIds: filingIds([...group.registered, ...group.repaid]),
        explanation: 'Multiple loan registration or repayment filings share the same lender and amount_inr, so they cannot be paired confidently. No chronology conclusion was drawn.',
      })
      continue
    }

    const [registered] = group.registered
    const [repaid] = group.repaid
    if (
      registered.filedDate !== null &&
      repaid.filedDate !== null &&
      repaid.filedDate < registered.filedDate
    ) {
      issues.push({
        type: 'loan-filing-date-chronology-inconsistency',
        severity: 'warning',
        filingIds: filingIds([registered, repaid]),
        explanation: `The loan repayment filing is dated ${repaid.filedDate}, before the loan registration filing dated ${registered.filedDate}. This is a filing-date chronology inconsistency; the dates do not establish when the underlying loan was actually repaid.`,
      })
    }
  }

  for (let index = 1; index < primaryAccounts.length; index += 1) {
    const previous = primaryAccounts[index - 1]
    const current = primaryAccounts[index]
    const previousYear = parseFinancialYear(previous.financialYear)
    const currentYear = parseFinancialYear(current.financialYear)
    if (currentYear !== previousYear + 1) continue

    const previousRevenue = previous.revenueInr
    const currentRevenue = current.revenueInr
    if (
      typeof previousRevenue !== 'number' ||
      typeof currentRevenue !== 'number' ||
      previousRevenue < 0 ||
      currentRevenue < 0 ||
      (previousRevenue === 0 && currentRevenue === 0)
    ) {
      continue
    }

    const ratio = previousRevenue === 0
      ? Number.POSITIVE_INFINITY
      : currentRevenue / previousRevenue
    if (ratio >= LARGE_REVENUE_CHANGE_RATIO || ratio <= 1 / LARGE_REVENUE_CHANGE_RATIO) {
      issues.push({
        type: 'unusual-revenue-change',
        severity: 'warning',
        financialYears: [previous.financialYear, current.financialYear],
        filingIds: filingIds([previous, current]),
        explanation: `Revenue changed by at least a factor of ${LARGE_REVENUE_CHANGE_RATIO} between consecutive financial years after unit normalization. The source figures are flagged, not corrected, and no unit error is assumed.`,
      })
    }
  }

  return issues
}
