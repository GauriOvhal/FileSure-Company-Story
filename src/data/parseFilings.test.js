import assert from 'node:assert/strict'
import test from 'node:test'
import {
  hasAccountsFilings,
  parseFilingsJson,
  readUploadedFilings,
} from './parseFilings.js'

test('reports an empty uploaded file clearly', () => {
  assert.throws(() => parseFilingsJson(''), /file is empty/i)
  assert.throws(() => parseFilingsJson(' \n\t '), /file is empty/i)
})

test('reports invalid JSON clearly', () => {
  assert.throws(() => parseFilingsJson('{"company":'), /not valid JSON/i)
})

test('reports a missing or blank company name', () => {
  assert.throws(() => parseFilingsJson('{"filings":[]}'), /missing a company name/i)
  assert.throws(
    () => parseFilingsJson('{"company":"  ","filings":[]}'),
    /missing a company name/i,
  )
})

test('reports a missing filings list', () => {
  assert.throws(
    () => parseFilingsJson('{"company":"Example Company"}'),
    /missing a filings list/i,
  )
})

test('accepts a company with no Accounts filings and detects that condition', () => {
  const result = parseFilingsJson('{"company":"Example Company","filings":[{"form":"Incorporation"}]}')

  assert.equal(hasAccountsFilings(result.dataset.filings), false)
  assert.equal(result.dataset.company, 'Example Company')
})

test('recognizes Accounts filings without assuming a fixed form capitalization', () => {
  assert.equal(hasAccountsFilings([{ form: ' aCcOuNtS ' }]), true)
  assert.equal(hasAccountsFilings([null, 'invalid', { form: 'Annual Return' }]), false)
})

test('preserves long company names, hundreds of records, and original JSON text', () => {
  const company = `${'A very long company name '.repeat(30)}Private Limited`
  const filings = Array.from({ length: 500 }, (_, index) => ({
    id: `F${index + 1}`,
    form: 'Annual Return',
    filed: '2025-01-01',
  }))
  const originalText = JSON.stringify({ company, filings })
  const result = parseFilingsJson(originalText)

  assert.equal(result.dataset.company, company)
  assert.equal(result.dataset.filings.length, 500)
  assert.equal(result.originalText, originalText)
})

test('reads browser file text and reports read failures', async () => {
  const originalText = '{"company":"Uploaded Company","filings":[]}'
  const result = await readUploadedFilings({ text: async () => originalText })

  assert.equal(result.originalText, originalText)
  assert.equal(result.dataset.company, 'Uploaded Company')
  await assert.rejects(
    readUploadedFilings({ text: async () => { throw new Error('read failed') } }),
    /could not read the selected file/i,
  )
})
