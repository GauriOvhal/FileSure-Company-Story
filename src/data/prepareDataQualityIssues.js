import { formatLakhs } from '../utils/filingPresentation.js'
import { parseFinancialYear } from '../utils/normalizeData.js'

function shareFinancialYear(left, right) {
  return left.financialYears?.some((year) => right.financialYears?.includes(year)) ?? false
}

function issueYearOrder(financialYears) {
  return [...financialYears].sort((left, right) =>
    parseFinancialYear(left) - parseFinancialYear(right),
  )
}

function mergeCorrectedRevenueIssues(component, correctionsForComponent) {
  const financialYears = new Set(component.flatMap((issue) => issue.financialYears ?? []))
  const filingIds = new Set(component.flatMap((issue) => issue.filingIds))
  const correctionExplanation = correctionsForComponent.map((correction) => (
    `For FY ${correction.financialYear}, the filed revenue was ${formatLakhs(correction.filedRevenue)}. Corrected by us to ${formatLakhs(correction.correctedRevenueLakhs)} for this view. Reason: ${correction.reason}`
  )).join(' ')

  for (const correction of correctionsForComponent) filingIds.add(correction.filingId)

  return {
    type: 'unusual-revenue-change',
    severity: 'warning',
    financialYears: issueYearOrder(financialYears),
    filingIds: [...filingIds],
    explanation: correctionExplanation,
  }
}

function mergeAnnualReturnIssues(annualReturnIssues) {
  const financialYears = issueYearOrder(
    annualReturnIssues.map((issue) => issue.financialYear),
  )
  const filingIds = [...new Set(annualReturnIssues.flatMap((issue) => issue.filingIds))]
  const listedYears = financialYears.map((year) => `FY${year}`).join(', ')

  return {
    type: 'annual-return-not-found',
    severity: 'info',
    financialYears,
    filingIds,
    explanation: `Annual Returns for ${listedYears} were not found in this data. This does not establish whether they were filed elsewhere.`,
  }
}

function issuePriority(issue) {
  const priorityByType = {
    'unusual-revenue-change': 0,
    'loan-filing-date-chronology-inconsistency': 1,
    'late-accounts-filing': 2,
  }
  if (Object.hasOwn(priorityByType, issue.type)) return priorityByType[issue.type]
  if (issue.severity === 'error') return 3
  if (issue.severity === 'warning') return 4
  return 5
}

export function prepareDataQualityIssues(issues, corrections) {
  const unusualIssues = issues.filter((issue) => issue.type === 'unusual-revenue-change')
  const processedIssues = new Set()
  const replacements = new Map()

  for (const firstIssue of unusualIssues) {
    if (processedIssues.has(firstIssue)) continue

    const component = [firstIssue]
    processedIssues.add(firstIssue)
    for (let index = 0; index < component.length; index += 1) {
      for (const candidate of unusualIssues) {
        if (!processedIssues.has(candidate) && shareFinancialYear(component[index], candidate)) {
          component.push(candidate)
          processedIssues.add(candidate)
        }
      }
    }

    const componentYears = new Set(component.flatMap((issue) => issue.financialYears ?? []))
    const relatedCorrections = corrections.filter((correction) =>
      componentYears.has(correction.financialYear),
    )
    if (relatedCorrections.length > 0) {
      replacements.set(firstIssue, mergeCorrectedRevenueIssues(component, relatedCorrections))
      for (const issue of component.slice(1)) replacements.set(issue, null)
    }
  }

  const annualReturnIssues = issues.filter(
    (issue) => issue.type === 'annual-return-not-found',
  )
  if (annualReturnIssues.length > 0) {
    replacements.set(
      annualReturnIssues[0],
      mergeAnnualReturnIssues(annualReturnIssues),
    )
    for (const issue of annualReturnIssues.slice(1)) replacements.set(issue, null)
  }

  const preparedIssues = []
  for (const issue of issues) {
    if (!replacements.has(issue)) {
      preparedIssues.push(issue)
    } else if (replacements.get(issue) !== null) {
      preparedIssues.push(replacements.get(issue))
    }
  }
  return preparedIssues.sort((left, right) =>
    issuePriority(left) - issuePriority(right),
  )
}
