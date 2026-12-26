const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 2,
})

const lakhFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 2,
})

export function formatINR(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 'Not reported'
  return `₹${inrFormatter.format(value)}`
}

export function formatLakhs(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 'Not reported'
  const sign = value < 0 ? '−' : ''
  return `${sign}₹${lakhFormatter.format(Math.abs(value))} lakh`
}

export function formatProfit(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 'Profit not reported'
  const label = value < 0 ? 'Loss' : 'Profit'
  return `${label} ${formatLakhs(Math.abs(value))}`
}

export function formatSignedLakhs(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 'Not available'
  const sign = value > 0 ? '+' : value < 0 ? '−' : ''
  return `${sign}₹${lakhFormatter.format(Math.abs(value))} lakh`
}

export function formatPercent(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 'Not available'
  const sign = value > 0 ? '+' : ''
  return `${sign}${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 1,
  }).format(value)}%`
}

export function formatFilingDate(isoDate, options = {}) {
  if (typeof isoDate !== 'string') return 'Date unavailable'
  const date = new Date(`${isoDate}T00:00:00Z`)
  if (!Number.isFinite(date.getTime())) return 'Date unavailable'

  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: options.short ? 'short' : 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

export function getFinancialYearForDate(isoDate) {
  if (typeof isoDate !== 'string') return null
  const match = /^(\d{4})-(\d{2})-\d{2}$/.exec(isoDate)
  if (!match) return null

  const year = Number(match[1])
  const month = Number(match[2])
  if (month < 1 || month > 12) return null

  const startYear = month >= 4 ? year : year - 1
  return `${startYear}-${String((startYear + 1) % 100).padStart(2, '0')}`
}

export function humanizeForm(form) {
  if (typeof form !== 'string' || form.trim() === '') return 'Unknown filing'
  return form.trim().replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function reportedAmount(value, unit) {
  if (value == null) return 'Not reported'
  return `${value}${unit ? ` ${unit}` : ''}`
}

export function getFilingDetails(record) {
  const raw = record?.raw
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    return ['Malformed filing record']
  }

  const form = String(raw.form ?? '').trim().toLowerCase()
  const details = []

  if (form === 'incorporation') {
    if (raw.capital_inr != null) details.push(`Initial capital ${formatINR(raw.capital_inr)}`)
    if (Array.isArray(raw.directors) && raw.directors.length > 0) {
      details.push(`Directors: ${raw.directors.join(', ')}`)
    }
  } else if (form === 'accounts') {
    if (raw.financial_year) details.push(`FY ${raw.financial_year}`)
    if (record.revenueInr != null) {
      details.push(`Revenue ${formatLakhs(record.revenueInr / 100_000)}`)
    } else if (Object.hasOwn(raw, 'revenue')) {
      details.push(`Reported revenue ${reportedAmount(raw.revenue, raw.unit)}`)
    }
    if (record.profitInr != null) {
      details.push(formatProfit(record.profitInr / 100_000))
    } else if (Object.hasOwn(raw, 'profit')) {
      details.push(`Reported profit ${reportedAmount(raw.profit, raw.unit)}`)
    }
    if (raw.note) details.push(`Filing note: ${raw.note}`)
  } else if (form === 'annual return') {
    if (raw.financial_year) details.push(`FY ${raw.financial_year}`)
    if (raw.shareholders != null) details.push(`${raw.shareholders} shareholders`)
  } else if (form === 'share allotment') {
    if (raw.shares != null) details.push(`${inrFormatter.format(raw.shares)} shares allotted`)
    if (raw.raised_inr != null) details.push(`${formatINR(raw.raised_inr)} raised`)
  } else if (form === 'loan registered' || form === 'loan repaid') {
    if (raw.lender) details.push(`Lender: ${raw.lender}`)
    if (raw.amount_inr != null) details.push(`Amount ${formatINR(raw.amount_inr)}`)
  } else if (form === 'director joined' || form === 'director left') {
    if (raw.name) details.push(raw.name)
  }

  if (details.length === 0) details.push('No additional filing details reported')
  return details
}
