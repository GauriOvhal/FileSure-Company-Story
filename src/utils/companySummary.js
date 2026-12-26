const rupeeFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 2,
})

function formatAmount(lakhs) {
  const absoluteLakhs = Math.abs(lakhs)
  if (absoluteLakhs >= 100) {
    return `₹${rupeeFormatter.format(absoluteLakhs / 100)} crore`
  }
  return `₹${rupeeFormatter.format(absoluteLakhs)} lakh`
}

function formatRevenue(lakhs) {
  const sign = lakhs < 0 ? '−' : ''
  return `${sign}${formatAmount(lakhs)}`
}

function joinFinancialYears(years) {
  if (years.length < 2) return years[0] ?? ''
  if (years.length === 2) return `${years[0]} and ${years[1]}`
  return `${years.slice(0, -1).join(', ')}, and ${years[years.length - 1]}`
}

function shortFinancialYear(financialYear) {
  return `FY${financialYear.slice(-2)}`
}

export function buildRevenueHeadline(financialSeries) {
  const revenueRecords = financialSeries.filter((record) =>
    Number.isFinite(record.revenueLakhs),
  )
  if (revenueRecords.length === 0) {
    return 'Revenue figures are not available for a trend headline.'
  }

  const first = revenueRecords[0]
  const last = revenueRecords[revenueRecords.length - 1]
  if (first === last) {
    return `Revenue was ${formatRevenue(first.revenueLakhs)} in ${shortFinancialYear(first.financialYear)}.`
  }

  if (first.revenueLakhs === last.revenueLakhs) {
    return `Revenue remained at ${formatRevenue(last.revenueLakhs)} from ${shortFinancialYear(first.financialYear)} to ${shortFinancialYear(last.financialYear)}.`
  }
  const direction = last.revenueLakhs > first.revenueLakhs ? 'grew' : 'fell'
  return `Revenue ${direction} from ${formatRevenue(first.revenueLakhs)} in ${shortFinancialYear(first.financialYear)} to ${formatRevenue(last.revenueLakhs)} in ${shortFinancialYear(last.financialYear)}.`
}

export function buildCompanySummary(financialSeries) {
  if (financialSeries.length === 0) {
    return 'Financial performance cannot be summarized from the available Accounts filings.'
  }

  const latest = financialSeries[financialSeries.length - 1]
  const lossYears = financialSeries
    .filter((record) => Number.isFinite(record.profitLakhs) && record.profitLakhs < 0)
    .map((record) => shortFinancialYear(record.financialYear))
  const profitDescription = Number.isFinite(latest.profitLakhs)
    ? `with a ${latest.profitLakhs < 0 ? 'loss' : 'profit'} of ${formatAmount(latest.profitLakhs)} in the latest year`
    : 'latest-year profit was not reported'
  const trend = buildRevenueHeadline(financialSeries).replace(/\.$/, '')
  const firstSentence = Number.isFinite(latest.profitLakhs)
    ? `${trend}, ${profitDescription}.`
    : `${trend}; ${profitDescription}.`
  const lossSentence = lossYears.length > 0
    ? `It made ${lossYears.length === 1 ? 'a loss' : 'losses'} in ${joinFinancialYears(lossYears)}.`
    : 'It reported no losses in the available years.'

  return `${firstSentence} ${lossSentence}`
}

