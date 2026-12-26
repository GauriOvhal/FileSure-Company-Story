import assert from 'node:assert/strict'
import test from 'node:test'
import { buildCompanySummary, buildRevenueHeadline } from './companySummary.js'
import { formatProfit } from './filingPresentation.js'

test('builds the requested growth headline from first and latest reported revenues', () => {
  assert.equal(
    buildRevenueHeadline([
      { financialYear: '2016-17', revenueLakhs: 18.4 },
      { financialYear: '2024-25', revenueLakhs: 1124.6 },
    ]),
    'Revenue grew from ₹18.4 lakh in FY17 to ₹11.25 crore in FY25.',
  )
})

test('headline handles falling, equal, and single-year revenue series', () => {
  assert.equal(
    buildRevenueHeadline([
      { financialYear: '2020-21', revenueLakhs: 250 },
      { financialYear: '2021-22', revenueLakhs: 25 },
    ]),
    'Revenue fell from ₹2.5 crore in FY21 to ₹25 lakh in FY22.',
  )
  assert.equal(
    buildRevenueHeadline([
      { financialYear: '2020-21', revenueLakhs: 25 },
      { financialYear: '2021-22', revenueLakhs: 25 },
    ]),
    'Revenue remained at ₹25 lakh from FY21 to FY22.',
  )
  assert.equal(
    buildRevenueHeadline([{ financialYear: '2023-24', revenueLakhs: 8.91 }]),
    'Revenue was ₹8.91 lakh in FY24.',
  )
})

test('summary formats losses without a minus sign', () => {
  const summary = buildCompanySummary([
    { financialYear: '2023-24', revenueLakhs: 8.91, profitLakhs: -3.1 },
  ])
  assert.match(summary, /loss of ₹3\.1 lakh/)
  assert.doesNotMatch(summary, /−₹3\.1 lakh/)
  assert.equal(formatProfit(-3.1), 'Loss ₹3.1 lakh')
})

test('company summary combines latest profit with data-derived short loss years', () => {
  assert.equal(
    buildCompanySummary([
      { financialYear: '2016-17', revenueLakhs: 18.4, profitLakhs: -3.1 },
      { financialYear: '2019-20', revenueLakhs: 198.3, profitLakhs: -4.2 },
      { financialYear: '2024-25', revenueLakhs: 1124.6, profitLakhs: 102.3 },
    ]),
    'Revenue grew from ₹18.4 lakh in FY17 to ₹11.25 crore in FY25, with a profit of ₹1.02 crore in the latest year. It made losses in FY17 and FY20.',
  )
})
