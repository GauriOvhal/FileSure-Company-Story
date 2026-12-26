import { calculateFinancialSeries } from '../utils/financialCalculations.js'
import {
  normalizeFilings,
  parseFinancialYear,
  selectPrimaryAccounts,
} from '../utils/normalizeData.js'

const MIN_NEIGHBOUR_RATIO = 10

export function applyRevenueUnitCorrections(sourceRecords) {
  const originalSeries = calculateFinancialSeries(sourceRecords)
  const normalizedRecords = normalizeFilings(sourceRecords)
  const primaryAccounts = selectPrimaryAccounts(normalizedRecords)
  const primaryByYear = new Map(
    primaryAccounts.map((record) => [record.financialYear, record]),
  )
  const corrections = []
  const analysisRecords = sourceRecords.slice()

  for (let index = 1; index < originalSeries.length - 1; index += 1) {
    const previous = originalSeries[index - 1]
    const current = originalSeries[index]
    const next = originalSeries[index + 1]
    const currentYear = parseFinancialYear(current.financialYear)
    const previousYear = parseFinancialYear(previous.financialYear)
    const nextYear = parseFinancialYear(next.financialYear)

    if (
      previousYear + 1 !== currentYear ||
      currentYear + 1 !== nextYear
    ) {
      continue
    }

    const sourceRecord = primaryByYear.get(current.financialYear)
    const raw = sourceRecord?.raw
    if (
      !raw ||
      String(raw.unit).trim().toLowerCase() !== 'lakhs' ||
      typeof raw.revenue !== 'number' ||
      !Number.isFinite(raw.revenue) ||
      raw.revenue <= 0 ||
      typeof previous.revenueLakhs !== 'number' ||
      typeof next.revenueLakhs !== 'number' ||
      previous.revenueLakhs <= 0 ||
      next.revenueLakhs <= 0
    ) {
      continue
    }

    if (
      raw.revenue > previous.revenueLakhs / MIN_NEIGHBOUR_RATIO ||
      raw.revenue > next.revenueLakhs / MIN_NEIGHBOUR_RATIO
    ) {
      continue
    }

    const interpretedRevenueLakhs = raw.revenue * 100
    const lowerNeighbour = Math.min(previous.revenueLakhs, next.revenueLakhs)
    const upperNeighbour = Math.max(previous.revenueLakhs, next.revenueLakhs)
    if (
      !Number.isFinite(interpretedRevenueLakhs) ||
      interpretedRevenueLakhs <= lowerNeighbour ||
      interpretedRevenueLakhs >= upperNeighbour
    ) {
      continue
    }

    const interpretedProfitLakhs =
      typeof raw.profit === 'number' &&
      Number.isFinite(raw.profit) &&
      Number.isFinite(raw.profit * 100)
        ? raw.profit * 100
        : null
    const reason = `Filed revenue ${raw.revenue} lakh is at least ${MIN_NEIGHBOUR_RATIO}x below both neighbouring Accounts years (${previous.financialYear}: ${previous.revenueLakhs} lakh; ${next.financialYear}: ${next.revenueLakhs} lakh). Interpreting the declared unit as crores gives ${interpretedRevenueLakhs} lakh, between those values.`

    corrections.push({
      originalIndex: sourceRecord.originalIndex,
      filingId: current.filingId,
      financialYear: current.financialYear,
      originalUnit: raw.unit,
      correctedUnit: 'crores',
      filedRevenue: raw.revenue,
      filedProfit: raw.profit,
      correctedRevenueLakhs: interpretedRevenueLakhs,
      correctedProfitLakhs: interpretedProfitLakhs,
      reason,
    })

    analysisRecords[sourceRecord.originalIndex] = {
      ...raw,
      unit: 'crores',
    }
  }

  return {
    corrections,
    financialSeries: calculateFinancialSeries(analysisRecords),
  }
}
