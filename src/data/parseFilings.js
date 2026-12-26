export function parseFilingsJson(originalText) {
  if (typeof originalText !== 'string' || originalText.trim() === '') {
    throw new Error('The selected file is empty. Choose a filings JSON file with data.')
  }

  let dataset
  try {
    dataset = JSON.parse(originalText)
  } catch {
    throw new Error('This file is not valid JSON. Check its syntax and try again.')
  }

  if (dataset === null || typeof dataset !== 'object' || Array.isArray(dataset)) {
    throw new Error('The JSON must contain a company name and a filings list.')
  }
  if (typeof dataset.company !== 'string' || dataset.company.trim() === '') {
    throw new Error('The JSON is missing a company name.')
  }
  if (!Array.isArray(dataset.filings)) {
    throw new Error('The JSON is missing a filings list.')
  }

  return { dataset, originalText }
}

export async function readUploadedFilings(file) {
  if (file === null || typeof file?.text !== 'function') {
    throw new Error('Could not read the selected file. Choose a JSON file and try again.')
  }

  let originalText
  try {
    originalText = await file.text()
  } catch {
    throw new Error('Could not read the selected file. Choose another JSON file and try again.')
  }

  return parseFilingsJson(originalText)
}

export function hasAccountsFilings(filings) {
  if (!Array.isArray(filings)) return false
  return filings.some((record) =>
    record !== null &&
    typeof record === 'object' &&
    !Array.isArray(record) &&
    String(record.form ?? '').trim().toLowerCase() === 'accounts',
  )
}
