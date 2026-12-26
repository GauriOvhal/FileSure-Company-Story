import { parseFilingsJson } from './parseFilings.js'

export async function loadFilings() {
  const response = await fetch('/filings.json', {
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    throw new Error(`Could not load filings.json (HTTP ${response.status}).`)
  }

  const originalText = await response.text()
  return parseFilingsJson(originalText)
}
