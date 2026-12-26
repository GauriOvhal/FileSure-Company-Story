import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { detectIssues } from './detectIssues.js'
import { calculateFinancialSeries } from './financialCalculations.js'
import {
  canonicalizeFilings,
  findConflictingDuplicateIdGroups,
  findExactDuplicateGroups,
  normalizeDate,
  normalizeFilings,
  normalizeMoneyToINR,
  selectPrimaryAccounts,
} from './normalizeData.js'

const datasetPath = new URL('../../public/filings.json', import.meta.url)
const dataset = JSON.parse(readFileSync(fileURLToPath(datasetPath), 'utf8'))

test('supplied dataset preserves records and produces the expected filing summary', () => {
  const normalized = normalizeFilings(dataset.filings)
  const exactDuplicates = findExactDuplicateGroups(normalized)
  const conflictingIds = findConflictingDuplicateIdGroups(normalized)
  const primaryAccounts = selectPrimaryAccounts(normalized)
  const issues = detectIssues(dataset.filings)
  const canonicalized = canonicalizeFilings(dataset.filings)
  const duplicateCount = canonicalized.duplicates.length

  assert.equal(dataset.filings.length, 19)
  assert.equal(duplicateCount, 1)
  assert.equal(canonicalized.canonicalRecords.length, 18)
  assert.equal(conflictingIds.length, 0)
  assert.equal(primaryAccounts.length, 8)
  assert.equal(exactDuplicates.reduce((count, group) => count + group.duplicateCount, 0), 1)
  assert.equal(canonicalized.originalRecords.length, 19)

  const duplicate = canonicalized.duplicates[0]
  assert.equal(duplicate.originalIndex, 7)
  assert.equal(duplicate.canonicalOriginalIndex, 6)
  assert.equal(duplicate.filingId, 'S1081')
  assert.ok(canonicalized.canonicalRecords.some((record) => record.raw.id === 'S1166'))
  assert.ok(canonicalized.canonicalRecords.some((record) => record.raw.id === 'S1171'))

  const revised = primaryAccounts.find((record) => record.financialYear === '2021-22')
  assert.equal(revised.raw.id, 'S1171')
  assert.equal(revised.revenueInr, 41_290_000)
  assert.equal(revised.profitInr, 2_980_000)

  const missingYears = issues
    .filter((issue) => issue.type === 'missing-financial-year')
    .map((issue) => issue.financialYear)
  assert.deepEqual(missingYears, ['2020-21'])
  assert.equal(
    issues.filter((issue) => issue.type === 'loan-filing-date-chronology-inconsistency').length,
    1,
  )

  const revenueWarnings = issues.filter((issue) => issue.type === 'unusual-revenue-change')
  assert.equal(revenueWarnings.length, 2)
  assert.deepEqual(
    revenueWarnings.map((issue) => issue.financialYears),
    [['2022-23', '2023-24'], ['2023-24', '2024-25']],
  )
  const missingAnnualReturns = issues
    .filter((issue) => issue.type === 'annual-return-not-found')
    .map((issue) => issue.financialYear)
  assert.deepEqual(missingAnnualReturns, [
    '2018-19',
    '2019-20',
    '2021-22',
    '2023-24',
    '2024-25',
  ])
  assert.ok(issues
    .filter((issue) => issue.type === 'annual-return-not-found')
    .every((issue) => issue.explanation.includes('not found in this data')))

  const lateAccounts = issues.filter((issue) => issue.type === 'late-accounts-filing')
  assert.deepEqual(lateAccounts.map((issue) => issue.filingIds), [['S1129']])
  assert.ok(!lateAccounts.some((issue) => issue.financialYear === '2021-22'))
  assert.ok(lateAccounts.every((issue) =>
    issue.explanation.includes('not a compliance conclusion'),
  ))
})

test('late filing is based on the first Accounts filing, not a later revision', () => {
  const records = [
    { id: 'BASE1', form: 'Accounts', filed: '2019-10-28', financial_year: '2018-19', unit: 'lakhs', revenue: 10, profit: 1 },
    { id: 'LATE1', form: 'Accounts', filed: '2021-01-12', financial_year: '2019-20', unit: 'lakhs', revenue: 10, profit: 1 },
    { id: 'ORIGINAL', form: 'Accounts', filed: '2022-10-27', financial_year: '2021-22', unit: 'lakhs', revenue: 10, profit: 1, note: 'Original filing' },
    { id: 'REVISED', form: 'Accounts', filed: '2022-12-15', financial_year: '2021-22', unit: 'lakhs', revenue: 11, profit: 1, note: 'Revised filing' },
    { id: 'BASE2', form: 'Accounts', filed: '2023-10-29', financial_year: '2022-23', unit: 'lakhs', revenue: 10, profit: 1 },
  ]
  const lateAccounts = detectIssues(records)
    .filter((issue) => issue.type === 'late-accounts-filing')

  assert.deepEqual(lateAccounts.map((issue) => issue.filingIds), [['LATE1']])
  assert.equal(lateAccounts[0].financialYear, '2019-20')
  assert.doesNotMatch(lateAccounts[0].explanation, /undefined/)
  assert.ok(!lateAccounts.some((issue) => issue.filingIds.includes('REVISED')))
})

test('normalizes supported dates and rejects impossible or unsupported dates', () => {
  assert.equal(normalizeDate('2019-10-29'), '2019-10-29')
  assert.equal(normalizeDate('29/10/2019'), '2019-10-29')
  assert.equal(normalizeDate('29/02/2020'), '2020-02-29')
  assert.equal(normalizeDate('29/02/2019'), null)
  assert.equal(normalizeDate('2019-13-01'), null)
  assert.equal(normalizeDate('10/29/2019'), null)
})

test('normalizes declared monetary units and rejects unsupported units', () => {
  assert.equal(normalizeMoneyToINR(1.25, 'lakhs'), 125_000)
  assert.equal(normalizeMoneyToINR(1.25, 'crores'), 12_500_000)
  assert.equal(normalizeMoneyToINR(125, 'rupees'), 125)
  assert.equal(normalizeMoneyToINR(10, 'thousands'), null)
  assert.equal(normalizeMoneyToINR(Number.NaN, 'rupees'), null)
  assert.equal(normalizeMoneyToINR(Number.MAX_VALUE, 'crores'), null)
})

test('flags conflicting duplicate IDs separately from normalized exact duplicates', () => {
  const records = [
    { id: 'D1', form: 'Accounts', filed: '2024-01-01', financial_year: '2023-24', unit: 'rupees', revenue: 10, profit: 1 },
    { id: 'D1', form: 'Accounts', filed: '01/01/2024', financial_year: '2023-24', unit: 'rupees', revenue: 11, profit: 1 },
  ]
  const normalized = normalizeFilings(records)

  assert.equal(findExactDuplicateGroups(normalized).length, 0)
  assert.deepEqual(findConflictingDuplicateIdGroups(normalized)[0].filingIds, ['D1', 'D1'])
  assert.ok(detectIssues(records).some((issue) => issue.type === 'conflicting-duplicate-id'))
})

test('malformed entries are preserved, indexed, and reported without throwing', () => {
  const malformedEntries = [null, null, [], 'not a record', 42, {}, { id: 'M1' }]
  const normalized = normalizeFilings(malformedEntries)
  const issues = detectIssues(malformedEntries)
  const malformedIssues = issues.filter((issue) => issue.type === 'malformed-record')

  assert.equal(normalized.length, malformedEntries.length)
  assert.deepEqual(normalized.map((record) => record.raw), malformedEntries)
  assert.deepEqual(normalized.map((record) => record.originalIndex), [0, 1, 2, 3, 4, 5, 6])
  assert.deepEqual(malformedIssues.map((issue) => issue.recordIndexes[0]), [0, 1, 2, 3, 4, 5, 6])
  assert.deepEqual(malformedIssues[6].filingIds, ['M1'])
  assert.ok(issues.some((issue) => issue.type === 'duplicate-filing'))
})

test('financial series uses primary records and skips growth across missing years', () => {
  const series = calculateFinancialSeries(dataset.filings)
  const fy2019 = series.find((row) => row.financialYear === '2019-20')
  const fy2021 = series.find((row) => row.financialYear === '2021-22')
  const fy2022 = series.find((row) => row.financialYear === '2022-23')

  assert.equal(series.length, 8)
  assert.equal(fy2019.revenueLakhs, 198.3)
  assert.equal(fy2021.yearOverYear.isConsecutive, false)
  assert.equal(fy2021.yearOverYear.revenue.changeLakhs, null)
  assert.equal(fy2022.yearOverYear.isConsecutive, true)
  assert.ok(Number.isFinite(fy2022.yearOverYear.profit.changeLakhs))
})

test('profit changes support losses and safely omit percent from zero or negative baselines', () => {
  const records = [
    { id: 'A', form: 'Accounts', filed: '2020-10-01', financial_year: '2019-20', unit: 'lakhs', revenue: 0, profit: -5 },
    { id: 'B', form: 'Accounts', filed: '2021-10-01', financial_year: '2020-21', unit: 'lakhs', revenue: 10, profit: 0 },
    { id: 'C', form: 'Accounts', filed: '2022-10-01', financial_year: '2021-22', unit: 'lakhs', revenue: 20, profit: 3 },
  ]
  const series = calculateFinancialSeries(records)

  assert.equal(series[1].yearOverYear.revenue.changeLakhs, 10)
  assert.equal(series[1].yearOverYear.revenue.changePercent, null)
  assert.equal(series[1].yearOverYear.profit.changeLakhs, 5)
  assert.equal(series[1].yearOverYear.profit.changePercent, null)
  assert.equal(series[2].yearOverYear.profit.changeLakhs, 3)
  assert.equal(series[2].yearOverYear.profit.changePercent, null)
})

test('invalid filing dates and unsupported units create explicit issues', () => {
  const issues = detectIssues([
    { id: 'BAD0', form: 'Loan registered', filed: '31/04/2024', lender: 'Bank', amount_inr: 100 },
    { id: 'BAD1', form: 'Accounts', filed: '2024-02-30', financial_year: '2023-24', unit: 'dollars', revenue: 10, profit: 2 },
  ])
  const types = issues.map((issue) => issue.type)

  assert.equal(types.filter((type) => type === 'invalid-date').length, 2)
  assert.ok(types.includes('unsupported-unit'))
  assert.equal(types.filter((type) => type === 'invalid-financial-value').length, 0)
})

test('negative profit is valid while negative revenue is reported', () => {
  const issues = detectIssues([
    { id: 'LOSS', form: 'Accounts', filed: '2024-10-01', financial_year: '2023-24', unit: 'lakhs', revenue: 10, profit: -3 },
    { id: 'NEGREV', form: 'Accounts', filed: '2024-10-01', financial_year: '2023-24', unit: 'lakhs', revenue: -1, profit: 0 },
  ])
  const invalidValueIssues = issues.filter((issue) => issue.type === 'invalid-financial-value')

  assert.equal(invalidValueIssues.length, 1)
  assert.deepEqual(invalidValueIssues[0].filingIds, ['NEGREV'])
})

test('loan chronology matches lender and amount, avoiding cross-matches for the same lender', () => {
  const records = [
    { id: 'REG100', form: 'Loan registered', filed: '2020-01-01', lender: 'Same Bank', amount_inr: 100 },
    { id: 'REG200', form: 'Loan registered', filed: '2022-01-01', lender: 'Same Bank', amount_inr: 200 },
    { id: 'REP100', form: 'Loan repaid', filed: '2019-01-01', lender: 'Same Bank', amount_inr: 100 },
    { id: 'REP200', form: 'Loan repaid', filed: '2021-01-01', lender: 'Same Bank', amount_inr: 200 },
  ]
  const chronologyIssues = detectIssues(records).filter(
    (issue) => issue.type === 'loan-filing-date-chronology-inconsistency',
  )

  assert.equal(chronologyIssues.length, 2)
  assert.deepEqual(chronologyIssues.map((issue) => issue.filingIds), [
    ['REG100', 'REP100'],
    ['REG200', 'REP200'],
  ])
  assert.ok(chronologyIssues.every((issue) => issue.explanation.includes('filing-date chronology')))
})

test('ambiguous loan records are not paired confidently', () => {
  const records = [
    { id: 'REG1', form: 'Loan registered', filed: '2022-01-01', lender: 'Same Bank', amount_inr: 100 },
    { id: 'REG2', form: 'Loan registered', filed: '2023-01-01', lender: 'Same Bank', amount_inr: 100 },
    { id: 'REP1', form: 'Loan repaid', filed: '2020-01-01', lender: 'Same Bank', amount_inr: 100 },
    { id: 'REP2', form: 'Loan repaid', filed: '2019-01-01', lender: 'Same Bank' },
  ]
  const issues = detectIssues(records)

  assert.ok(issues.some((issue) => issue.type === 'ambiguous-loan-match'))
  assert.ok(issues.some((issue) => issue.type === 'unresolved-loan-match'))
  assert.ok(!issues.some((issue) => issue.type === 'loan-filing-date-chronology-inconsistency'))
})

test('unusual revenue movements are flagged without changing source records', () => {
  const records = [
    { id: 'R1', form: 'Accounts', filed: '2023-10-01', financial_year: '2022-23', unit: 'lakhs', revenue: 100, profit: 10 },
    { id: 'R2', form: 'Accounts', filed: '2024-10-01', financial_year: '2023-24', unit: 'lakhs', revenue: 5, profit: 1 },
    { id: 'R3', form: 'Accounts', filed: '2025-10-01', financial_year: '2024-25', unit: 'lakhs', revenue: 100, profit: 10 },
  ]
  const original = JSON.stringify(records)
  const issues = detectIssues(records)

  assert.equal(issues.filter((issue) => issue.type === 'unusual-revenue-change').length, 2)
  assert.equal(JSON.stringify(records), original)
})
