import { BriefcaseBusiness, CircleDollarSign, FileText } from 'lucide-react'
import { useState } from 'react'
import { formatFilingDate, getFilingDetails, humanizeForm } from '../utils/filingPresentation.js'

function timelineIcon(form) {
  const normalized = String(form ?? '').toLowerCase()
  if (normalized.includes('loan') || normalized.includes('share')) return CircleDollarSign
  if (normalized.includes('director')) return BriefcaseBusiness
  return FileText
}

function displayFinancialYear(financialYear) {
  return financialYear === 'unavailable'
    ? 'Filing year unavailable'
    : `Filing FY ${financialYear.replace('-', '–')}`
}

function limitTimelineGroups(groups, showAll) {
  let remaining = showAll ? Infinity : 20
  return groups.map((group) => {
    const visibleEntries = group.entries.slice(0, remaining)
    remaining -= visibleEntries.length
    return { ...group, visibleEntries }
  })
}

function CompanyTimeline({
  groups,
  primaryFinancialKeys,
  revisedFilingIds,
  correctedFinancialKeys,
}) {
  const [showAll, setShowAll] = useState(false)
  const entryCount = groups.reduce((count, group) => count + group.entries.length, 0)
  const visibleGroups = limitTimelineGroups(groups, showAll)

  return (
    <section className="page-section timeline-section" id="timeline" aria-labelledby="timeline-title">
      <div className="section-heading">
        <div>
          <p className="section-kicker">COMPANY RECORD</p>
          <h2 id="timeline-title">Filing timeline</h2>
        </div>
        <p className="section-caption">
          {entryCount} filing events, grouped by filing date (April–March)
        </p>
      </div>

      {entryCount === 0 ? (
        <div className="empty-panel">No filings are available for the timeline.</div>
      ) : (
        <div className="timeline-groups">
          {visibleGroups.map(({ financialYear, entries, visibleEntries }) => {
            return (
              <section className="timeline-year-group" key={financialYear}>
                <h3 className="timeline-year-heading">{displayFinancialYear(financialYear)}</h3>
                <ol className="timeline-year-events">
                  {entries.length === 0 && (
                    <li className="timeline-empty-period">No filings in this period</li>
                  )}
                  {visibleEntries.map(({ record, duplicateOf }) => {
                  const raw = record.raw
                  const isObject = raw !== null && typeof raw === 'object' && !Array.isArray(raw)
                  const id = isObject ? raw.id : null
                  const form = isObject ? raw.form : null
                  const accountsYear = isObject ? raw.financial_year : null
                  const primaryKey = `${accountsYear}:${id}`
                  const isAccounts = String(form ?? '').toLowerCase() === 'accounts'
                  const isPrimary = primaryFinancialKeys.has(primaryKey)
                  const hasRevisedYear = isAccounts && [...revisedFilingIds].some((revisedId) =>
                    primaryFinancialKeys.has(`${accountsYear}:${revisedId}`),
                  )
                  const isRevised = hasRevisedYear && isPrimary && revisedFilingIds.has(String(id))
                  const isEarlierVersion = hasRevisedYear && !isPrimary
                  const isCorrected = correctedFinancialKeys.has(primaryKey)
                  const Icon = timelineIcon(form)
                  const details = getFilingDetails(record)

                  return (
                    <li className="timeline-event" key={`timeline-${record.originalIndex}`}>
                      <time className="timeline-event-date" dateTime={record.filedDate || undefined}>
                        {formatFilingDate(record.filedDate, { short: true })}
                      </time>
                      <Icon className="timeline-event-icon" size={15} strokeWidth={1.7} aria-hidden="true" />
                      <p className="timeline-event-line">
                        <span className="timeline-event-id">{id ?? 'ID unavailable'}</span>
                        <strong>{humanizeForm(form)}</strong>
                        {details.length > 0 && <span>{details.join(' · ')}</span>}
                        {(isPrimary || isEarlierVersion || isRevised || isCorrected || duplicateOf !== null) && (
                          <span className="timeline-tags">
                            {isPrimary && <span className="tag tag-primary">Primary accounts</span>}
                            {isEarlierVersion && <span className="tag tag-revised">Earlier accounts filing</span>}
                            {isRevised && <span className="tag tag-revised">Revised filing</span>}
                            {isCorrected && <span className="tag tag-corrected">Corrected by us</span>}
                            {duplicateOf !== null && (
                              <a className="tag tag-duplicate" href="#data-quality">
                                Duplicate · see data quality
                              </a>
                            )}
                          </span>
                        )}
                      </p>
                    </li>
                  )
                  })}
                </ol>
              </section>
            )
          })}
          {entryCount > 20 && !showAll && (
            <button
              className="button button-secondary timeline-show-all"
              type="button"
              onClick={() => setShowAll(true)}
            >
              Show all {entryCount} events
            </button>
          )}
        </div>
      )}
    </section>
  )
}

export default CompanyTimeline
