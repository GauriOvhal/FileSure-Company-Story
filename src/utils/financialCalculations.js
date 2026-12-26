import {
  normalizeFilings,
  parseFinancialYear,
  selectPrimaryAccounts,
} from './normalizeData.js'

const INR_PER_LAKH = 100_000

function amountChange(currentInr, previousInr) {
  if (
    typeof currentInr !== 'number' ||
    !Number.isFinite(currentInr) ||
    typeof previousInr !== 'number' ||
    !Number.isFinite(previousInr)
  ) {
    return { changeLakhs: null, changePercent: null }
  }

  const changeLakhs = (currentInr - previousInr) / INR_PER_LAKH
  // Percent changes from a zero or negative baseline are omitted to avoid misleading growth rates.
  const changePercent = previousInr > 0
    ? ((currentInr - previousInr) / previousInr) * 100
    : null
  return { changeLakhs, changePercent }
}

export function calculateFinancialSeries(sourceRecords) {
  const normalizedRecords = normalizeFilings(sourceRecords)
  const primaryAccounts = selectPrimaryAccounts(normalizedRecords)

  return primaryAccounts.map((record, index) => {
    const revenueInr = record.revenueInr
    const profitInr = record.profitInr
    const row = {
      financialYear: record.financialYear,
      filingId: record.raw.id == null ? null : String(record.raw.id),
      filedDate: record.filedDate,
      revenueInr,
      profitInr,
      revenueLakhs: revenueInr === null ? null : revenueInr / INR_PER_LAKH,
      profitLakhs: profitInr === null ? null : profitInr / INR_PER_LAKH,
      yearOverYear: null,
    }

    if (index === 0) return row

    const previous = primaryAccounts[index - 1]
    const isConsecutive =
      parseFinancialYear(record.financialYear) ===
      parseFinancialYear(previous.financialYear) + 1

    row.yearOverYear = {
      isConsecutive,
      revenue: isConsecutive
        ? amountChange(revenueInr, previous.revenueInr)
        : { changeLakhs: null, changePercent: null },
      profit: isConsecutive
        ? amountChange(profitInr, previous.profitInr)
        : { changeLakhs: null, changePercent: null },
    }
    return row
  })
}
