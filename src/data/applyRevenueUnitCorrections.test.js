import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { applyRevenueUnitCorrections } from './applyRevenueUnitCorrections.js'

const datasetUrl = new URL('../../public/filings.json', import.meta.url)
const dataset = JSON.parse(readFileSync(fileURLToPath(datasetUrl), 'utf8'))

test('applies the guarded correction to the supplied anomalous unit and recalculates growth', () => {
  const originalJson = JSON.stringify(dataset.filings)
  const result = applyRevenueUnitCorrections(dataset.filings)
  const correction = result.corrections[0]
  const correctedYear = result.financialSeries.find(
    (row) => row.financialYear === '2023-24',
  )
  const followingYear = result.financialSeries.find(
    (row) => row.financialYear === '2024-25',
  )

  assert.equal(result.corrections.length, 1)
  assert.equal(correction.filingId, 'S1239')
  assert.equal(correction.originalUnit, 'lakhs')
  assert.equal(correction.correctedUnit, 'crores')
  assert.equal(correction.filedRevenue, 8.91)
  assert.equal(correction.filedProfit, 0.77)
  assert.equal(correction.correctedRevenueLakhs, 891)
  assert.equal(correction.correctedProfitLakhs, 77)
  assert.equal(correctedYear.revenueLakhs, 891)
  assert.equal(correctedYear.profitLakhs, 77)
  assert.equal(correctedYear.yearOverYear.revenue.changeLakhs, 253)
  assert.ok(Math.abs(followingYear.yearOverYear.revenue.changeLakhs - 233.6) < 1e-9)
  assert.ok(correction.reason.includes('at least 10x below both neighbouring Accounts years'))
  assert.equal(JSON.stringify(dataset.filings), originalJson)
})

test('does not correct a low lakhs value when crores would not put it between neighbours', () => {
  const records = [
    { id: 'LOWER', form: 'Accounts', filed: '2022-10-01', financial_year: '2021-22', unit: 'lakhs', revenue: 1000, profit: 10 },
    { id: 'CANDIDATE', form: 'Accounts', filed: '2023-10-01', financial_year: '2022-23', unit: 'lakhs', revenue: 5, profit: 1 },
    { id: 'UPPER', form: 'Accounts', filed: '2024-10-01', financial_year: '2023-24', unit: 'lakhs', revenue: 2000, profit: 20 },
  ]
  const result = applyRevenueUnitCorrections(records)
  const unchangedYear = result.financialSeries.find(
    (row) => row.financialYear === '2022-23',
  )

  assert.equal(result.corrections.length, 0)
  assert.equal(unchangedYear.revenueLakhs, 5)
})

test('does not correct a low value that is not ten times below both neighbours', () => {
  const records = [
    { id: 'LOWER', form: 'Accounts', filed: '2022-10-01', financial_year: '2021-22', unit: 'lakhs', revenue: 500, profit: 10 },
    { id: 'CANDIDATE', form: 'Accounts', filed: '2023-10-01', financial_year: '2022-23', unit: 'lakhs', revenue: 100, profit: 1 },
    { id: 'UPPER', form: 'Accounts', filed: '2024-10-01', financial_year: '2023-24', unit: 'lakhs', revenue: 2000, profit: 20 },
  ]
  const result = applyRevenueUnitCorrections(records)

  assert.equal(result.corrections.length, 0)
  assert.equal(
    result.financialSeries.find((row) => row.financialYear === '2022-23').revenueLakhs,
    100,
  )
})
