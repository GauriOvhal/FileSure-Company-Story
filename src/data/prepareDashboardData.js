import { canonicalizeFilings, parseFinancialYear } from '../utils/normalizeData.js'
import { detectIssues } from '../utils/detectIssues.js'
import { applyRevenueUnitCorrections } from './applyRevenueUnitCorrections.js'
import { getFinancialYearForDate } from '../utils/filingPresentation.js'

export function prepareDashboardData(dataset) {
  const canonicalized = canonicalizeFilings(dataset.filings)
  const issues = detectIssues(dataset.filings)
  const { financialSeries, corrections } = applyRevenueUnitCorrections(dataset.filings)
  const normalizedByIndex = new Map(
    canonicalized.normalizedRecords.map((record) => [record.originalIndex, record]),
  )

  // Begin with canonical records, then explicitly reinsert exact duplicates for history.
  const timelineEntries = canonicalized.canonicalRecords.map((record) => ({
    record,
    duplicateOf: null,
    filingFinancialYear: getFinancialYearForDate(record.filedDate),
  }))

  for (const duplicate of canonicalized.duplicates) {
    timelineEntries.push({
      record: normalizedByIndex.get(duplicate.originalIndex),
      duplicateOf: duplicate.canonicalOriginalIndex,
      filingFinancialYear: getFinancialYearForDate(
        normalizedByIndex.get(duplicate.originalIndex)?.filedDate,
      ),
    })
  }

  timelineEntries.sort((left, right) => {
    const leftDate = left.record.filedDate
    const rightDate = right.record.filedDate
    if (leftDate === null && rightDate !== null) return 1
    if (leftDate !== null && rightDate === null) return -1
    return (leftDate ?? '').localeCompare(rightDate ?? '') ||
      left.record.originalIndex - right.record.originalIndex
  })

  const entriesByYear = new Map()
  for (const entry of timelineEntries) {
    const key = entry.filingFinancialYear ?? 'unavailable'
    const entries = entriesByYear.get(key) ?? []
    entries.push(entry)
    entriesByYear.set(key, entries)
  }

  const populatedGroups = [...entriesByYear.entries()]
    .map(([financialYear, entries]) => ({ financialYear, entries }))
    .sort((left, right) => {
      if (left.financialYear === 'unavailable') return 1
      if (right.financialYear === 'unavailable') return -1
      return parseFinancialYear(left.financialYear) - parseFinancialYear(right.financialYear)
    })
  const availableGroups = populatedGroups.filter(
    (group) => group.financialYear !== 'unavailable',
  )
  const groupsByYear = new Map(
    availableGroups.map((group) => [group.financialYear, group.entries]),
  )
  const timelineGroups = []
  if (availableGroups.length > 0) {
    const firstYear = parseFinancialYear(availableGroups[0].financialYear)
    const lastYear = parseFinancialYear(availableGroups[availableGroups.length - 1].financialYear)
    for (let year = firstYear; year <= lastYear; year += 1) {
      const financialYear = `${year}-${String((year + 1) % 100).padStart(2, '0')}`
      timelineGroups.push({
        financialYear,
        entries: groupsByYear.get(financialYear) ?? [],
      })
    }
  }
  const unavailableGroup = populatedGroups.find((group) => group.financialYear === 'unavailable')
  if (unavailableGroup) timelineGroups.push(unavailableGroup)

  return {
    canonicalized,
    issues,
    financialSeries,
    corrections,
    timelineEntries,
    timelineGroups,
    normalizedByIndex,
  }
}
