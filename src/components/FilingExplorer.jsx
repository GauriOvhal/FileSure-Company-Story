import {
  Search,
  ArrowDownWideNarrow,
  ArrowUpWideNarrow,
  ChevronDown,
  ChevronUp,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { formatFilingDate, getFilingDetails, humanizeForm } from '../utils/filingPresentation.js'

function FilingExplorer({
  records,
  duplicateByIndex,
  revisedFilingIds,
  primaryFinancialKeys,
  correctedFinancialKeys,
}) {
  const [query, setQuery] = useState('')
  const [formFilter, setFormFilter] = useState('all')
  const [sortOrder, setSortOrder] = useState('newest')
  const [isExpanded, setIsExpanded] = useState(false)

  const forms = useMemo(() => (
    [...new Set(records
      .map(({ raw }) => raw && typeof raw === 'object' && !Array.isArray(raw) ? raw.form : null)
      .filter((form) => typeof form === 'string' && form.trim() !== '')
    )].sort((left, right) => left.localeCompare(right))
  ), [records])

  const filteredRecords = useMemo(() => {
    const search = query.trim().toLowerCase()
    return records
      .filter(({ raw }) => {
        const object = raw && typeof raw === 'object' && !Array.isArray(raw)
        const id = object ? String(raw.id ?? '') : ''
        const form = object ? String(raw.form ?? '') : ''
        const matchesSearch = search === '' ||
          id.toLowerCase().includes(search) ||
          form.toLowerCase().includes(search)
        const matchesForm = formFilter === 'all' || form === formFilter
        return matchesSearch && matchesForm
      })
      .sort((left, right) => {
        if (left.filedDate === null && right.filedDate !== null) return 1
        if (left.filedDate !== null && right.filedDate === null) return -1
        const dateOrder = (left.filedDate ?? '').localeCompare(right.filedDate ?? '')
        if (dateOrder === 0) return left.originalIndex - right.originalIndex
        return sortOrder === 'newest' ? -dateOrder : dateOrder
      })
  }, [records, query, formFilter, sortOrder])

  return (
    <section className="page-section explorer-section" id="filings" aria-labelledby="filings-title">
      <div className="section-heading">
        <div>
          <p className="section-kicker">SOURCE RECORDS</p>
          <h2 id="filings-title">Filing explorer</h2>
        </div>
        <div className="explorer-heading-actions">
          <p className="section-caption">
            {records.length} filing records, including duplicates and revisions
          </p>
          <button
            type="button"
            className="button button-secondary explorer-toggle"
            aria-expanded={isExpanded}
            aria-controls="filing-explorer-content"
            onClick={() => setIsExpanded((expanded) => !expanded)}
          >
            {isExpanded
              ? <ChevronUp size={16} aria-hidden="true" />
              : <ChevronDown size={16} aria-hidden="true" />}
            {isExpanded ? 'Hide filings' : `Show filings (${records.length})`}
          </button>
        </div>
      </div>

      <div id="filing-explorer-content" hidden={!isExpanded}>
      <div className="explorer-toolbar">
        <label className="search-field">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Search filing ID or type</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search ID or filing type"
          />
        </label>
        <label className="filter-field">
          <span>Filing type</span>
          <select value={formFilter} onChange={(event) => setFormFilter(event.target.value)}>
            <option value="all">All types</option>
            {forms.map((form) => <option key={form} value={form}>{humanizeForm(form)}</option>)}
          </select>
        </label>
        <button
          type="button"
          className="button button-secondary sort-button"
          onClick={() => setSortOrder((current) => current === 'newest' ? 'oldest' : 'newest')}
          aria-label={`Sort by filing date, currently ${sortOrder === 'newest' ? 'newest first' : 'oldest first'}`}
        >
          {sortOrder === 'newest'
            ? <ArrowDownWideNarrow size={16} aria-hidden="true" />
            : <ArrowUpWideNarrow size={16} aria-hidden="true" />}
          {sortOrder === 'newest' ? 'Newest first' : 'Oldest first'}
        </button>
      </div>

      {filteredRecords.length === 0 ? (
        <div className="explorer-empty">
          <Search size={22} aria-hidden="true" />
          <h3>No matching filings</h3>
          <p>Try a different filing ID or type, or clear the selected type filter.</p>
          {(query || formFilter !== 'all') && (
            <button
              className="text-button"
              type="button"
              onClick={() => {
                setQuery('')
                setFormFilter('all')
              }}
            >
              Clear search and filters
            </button>
          )}
        </div>
      ) : (
        <div className="table-scroll">
          <table className="filings-table">
            <thead>
              <tr>
                <th scope="col">Filed</th>
                <th scope="col">Filing ID</th>
                <th scope="col">Form</th>
                <th scope="col">Financial year</th>
                <th scope="col">Record details</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((record) => {
                const raw = record.raw
                const object = raw && typeof raw === 'object' && !Array.isArray(raw)
                const id = object ? raw.id : null
                const form = object ? raw.form : null
                const duplicate = duplicateByIndex.get(record.originalIndex)
                const financialYear = object ? raw.financial_year : null
                const isPrimary = primaryFinancialKeys.has(`${financialYear}:${id}`)
                const isRevised = revisedFilingIds.has(String(id))
                const isCorrected = correctedFinancialKeys.has(`${financialYear}:${id}`)
                const details = getFilingDetails(record)

                return (
                  <tr key={`filing-${record.originalIndex}`}>
                    <td data-label="Filed">{formatFilingDate(record.filedDate, { short: true })}</td>
                    <td data-label="Filing ID">
                      <span className="table-id">{id || 'Unavailable'}</span>
                      {duplicate && <span className="table-tag duplicate-table-tag">Duplicate</span>}
                    </td>
                    <td data-label="Form">
                      {humanizeForm(form)}
                      {isRevised && <span className="table-tag revised-table-tag">Revision history</span>}
                      {isPrimary && <span className="table-tag primary-table-tag">Primary</span>}
                      {isCorrected && <span className="table-tag corrected-table-tag">Corrected by us</span>}
                    </td>
                    <td data-label="Financial year">{financialYear || '—'}</td>
                    <td data-label="Record details" className="details-cell">{details.join(' · ')}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
      </div>
    </section>
  )
}

export default FilingExplorer
