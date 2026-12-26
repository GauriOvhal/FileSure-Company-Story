import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { prepareDashboardData } from './prepareDashboardData.js'
import { getFinancialYearForDate } from '../utils/filingPresentation.js'

const dataset = JSON.parse(
  readFileSync(new URL('../../public/filings.json', import.meta.url), 'utf8'),
)

test('filing dates map to April–March financial years', () => {
  assert.equal(getFinancialYearForDate('2023-03-31'), '2022-23')
  assert.equal(getFinancialYearForDate('2023-04-01'), '2023-24')
  assert.equal(getFinancialYearForDate('not-a-date'), null)
  assert.equal(getFinancialYearForDate('2023-13-01'), null)
})

test('timeline groups preserve every supplied filing, including exact duplicates', () => {
  const { timelineGroups } = prepareDashboardData(dataset)
  const entries = timelineGroups.flatMap((group) => group.entries)
  const duplicateEntries = entries.filter((entry) => entry.duplicateOf !== null)
  const yearNumbers = timelineGroups
    .filter((group) => group.financialYear !== 'unavailable')
    .map((group) => Number(group.financialYear.slice(0, 4)))

  assert.equal(entries.length, 19)
  assert.equal(duplicateEntries.length, 1)
  assert.deepEqual(yearNumbers, [...yearNumbers].sort((left, right) => left - right))
  assert.deepEqual(
    timelineGroups.find((group) => group.financialYear === '2021-22').entries,
    [],
  )
  assert.ok(entries.every((entry) =>
    entry.filingFinancialYear === getFinancialYearForDate(entry.record.filedDate),
  ))
})
