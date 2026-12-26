import { AlertCircle, BadgeCheck, CircleHelp, Info } from 'lucide-react'
import { prepareDataQualityIssues } from '../data/prepareDataQualityIssues.js'

const issueLabels = {
  'duplicate-filing': 'Exact duplicate filing',
  'conflicting-duplicate-id': 'Conflicting filing ID',
  'missing-financial-year': 'Missing Accounts year',
  'annual-return-not-found': 'Annual Return not found in data',
  'revised-accounts': 'Revised Accounts filing',
  'late-accounts-filing': 'Late Accounts filing',
  'invalid-date': 'Invalid filing date',
  'unsupported-unit': 'Unsupported financial unit',
  'invalid-financial-value': 'Invalid financial value',
  'loan-filing-date-chronology-inconsistency': 'Filing-date chronology',
  'unusual-revenue-change': 'Unusual revenue movement',
  'malformed-record': 'Malformed filing record',
  'ambiguous-loan-match': 'Ambiguous loan match',
  'unresolved-loan-match': 'Loan match unavailable',
}

function severityPresentation(severity) {
  if (severity === 'error') {
    return { label: 'Validation error', className: 'severity-error', Icon: AlertCircle }
  }
  if (severity === 'warning') {
    return { label: 'Review', className: 'severity-warning', Icon: CircleHelp }
  }
  return { label: 'Informational', className: 'severity-info', Icon: Info }
}

function DataQualityPanel({ issues, corrections }) {
  const displayIssues = prepareDataQualityIssues(issues, corrections)
  const validationCount = displayIssues.filter((issue) => issue.severity === 'error').length
  const reviewCount = displayIssues.filter((issue) => issue.severity === 'warning').length

  return (
    <section className="page-section quality-section" id="data-quality" aria-labelledby="quality-title">
      <div className="section-heading">
        <div>
          <p className="section-kicker">TRANSPARENCY</p>
          <h2 id="quality-title">Data quality</h2>
        </div>
        <p className="section-caption">
          {validationCount} validation error{validationCount === 1 ? '' : 's'} · {reviewCount} item{reviewCount === 1 ? '' : 's'} to review
        </p>
      </div>
      <p className="quality-intro">
        These signals describe the supplied filing data. A warning is not proof that a figure is incorrect.
      </p>

      {displayIssues.length === 0 ? (
        <div className="quality-clear">
          <BadgeCheck size={19} aria-hidden="true" />
          <span>No data quality issues were detected in the supplied filings.</span>
        </div>
      ) : (
        <div className="issue-list">
          {displayIssues.map((issue, index) => {
            const severity = severityPresentation(issue.severity)
            const Icon = severity.Icon
            const title = issueLabels[issue.type] || 'Data observation'
            const extra = issue.financialYear
              ? `FY ${issue.financialYear}`
              : issue.financialYears?.map((year) => `FY ${year}`).join(
                issue.type === 'annual-return-not-found' ? ', ' : ' → ',
              )
            return (
              <article className={`issue-card ${severity.className}`} key={`${issue.type}-${issue.filingIds.join('-')}-${index}`}>
                <div className="issue-icon"><Icon size={17} aria-hidden="true" /></div>
                <div className="issue-content">
                  <div className="issue-title-line">
                    <h3>{title}</h3>
                    {extra && <span className="issue-period">{extra}</span>}
                  </div>
                  <p>{issue.explanation}</p>
                  <div className="issue-footer">
                    <span className={`severity-label ${severity.className}`}>{severity.label}</span>
                    {issue.filingIds.length > 0 && (
                      <span className="affected-filings">
                        Affected {issue.filingIds.length > 1 ? 'filings' : 'filing'}: {issue.filingIds.join(', ')}
                      </span>
                    )}
                    {issue.primaryFilingId && (
                      <span className="affected-filings">Primary record: {issue.primaryFilingId}</span>
                    )}
                    {issue.recordIndexes?.length > 0 && issue.filingIds.length === 0 && (
                      <span className="affected-filings">Source record position {issue.recordIndexes[0] + 1}</span>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default DataQualityPanel
