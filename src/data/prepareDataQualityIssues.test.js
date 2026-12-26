import assert from 'node:assert/strict'
import test from 'node:test'
import { prepareDataQualityIssues } from './prepareDataQualityIssues.js'

test('merges correction-adjacent revenue warnings and keeps unrelated warnings separate', () => {
  const correctedIssues = [
    {
      type: 'unusual-revenue-change',
      severity: 'warning',
      financialYears: ['2022-23', '2023-24'],
      filingIds: ['S1204', 'S1239'],
      explanation: 'Original warning one.',
    },
    {
      type: 'unusual-revenue-change',
      severity: 'warning',
      financialYears: ['2023-24', '2024-25'],
      filingIds: ['S1239', 'S1266'],
      explanation: 'Original warning two.',
    },
  ]
  const unrelatedIssue = {
    type: 'unusual-revenue-change',
    severity: 'warning',
    financialYears: ['2025-26', '2026-27'],
    filingIds: ['S1300', 'S1301'],
    explanation: 'Unrelated movement.',
  }
  const correction = {
    financialYear: '2023-24',
    filingId: 'S1239',
    filedRevenue: 8.91,
    correctedRevenueLakhs: 891,
    reason: 'The interpretation falls between the neighbouring revenues.',
  }

  const result = prepareDataQualityIssues(
    [...correctedIssues, unrelatedIssue],
    [correction],
  )

  assert.equal(result.length, 2)
  assert.deepEqual(result[0].financialYears, ['2022-23', '2023-24', '2024-25'])
  assert.deepEqual(result[0].filingIds, ['S1204', 'S1239', 'S1266'])
  assert.match(result[0].explanation, /filed revenue was ₹8\.91 lakh/)
  assert.match(result[0].explanation, /Corrected by us to ₹891 lakh/)
  assert.match(result[0].explanation, /falls between the neighbouring revenues/)
  assert.doesNotMatch(result[0].explanation, /not corrected/i)
  assert.equal(result[1], unrelatedIssue)
})

test('merges missing Annual Return observations into one card listing the years', () => {
  const issues = [
    {
      type: 'annual-return-not-found',
      severity: 'info',
      financialYear: '2019-20',
      filingIds: ['S1129'],
      explanation: 'Original FY2019-20 observation.',
    },
    {
      type: 'annual-return-not-found',
      severity: 'info',
      financialYear: '2018-19',
      filingIds: ['S1081'],
      explanation: 'Original FY2018-19 observation.',
    },
  ]

  const result = prepareDataQualityIssues(issues, [])

  assert.equal(result.length, 1)
  assert.deepEqual(result[0].financialYears, ['2018-19', '2019-20'])
  assert.deepEqual(result[0].filingIds, ['S1129', 'S1081'])
  assert.match(result[0].explanation, /FY2018-19, FY2019-20/)
  assert.match(result[0].explanation, /not found in this data/)
})

test('shows corrected revenue, chronology and late-filing warnings before informational cards', () => {
  const issues = [
    { type: 'revised-accounts', severity: 'info', financialYear: '2021-22', filingIds: ['S1171'] },
    { type: 'late-accounts-filing', severity: 'warning', financialYear: '2019-20', filingIds: ['S1129'] },
    { type: 'loan-filing-date-chronology-inconsistency', severity: 'warning', filingIds: ['S1129', 'S1178'] },
    { type: 'unusual-revenue-change', severity: 'warning', financialYears: ['2022-23', '2023-24'], filingIds: ['S1204', 'S1239'] },
    { type: 'annual-return-not-found', severity: 'info', financialYear: '2019-20', filingIds: ['S1129'] },
  ]
  const correction = {
    financialYear: '2023-24',
    filingId: 'S1239',
    filedRevenue: 8.91,
    correctedRevenueLakhs: 891,
    reason: 'Corrected unit interpretation.',
  }

  const result = prepareDataQualityIssues(issues, [correction])

  assert.deepEqual(result.map((issue) => issue.type), [
    'unusual-revenue-change',
    'loan-filing-date-chronology-inconsistency',
    'late-accounts-filing',
    'revised-accounts',
    'annual-return-not-found',
  ])
})
