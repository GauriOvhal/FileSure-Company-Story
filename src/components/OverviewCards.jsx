import { Archive, CalendarDays, IndianRupee, Layers3 } from 'lucide-react'
import { formatFilingDate, formatINR } from '../utils/filingPresentation.js'

const cards = [
  { key: 'capital', label: 'Initial capital', icon: IndianRupee },
  { key: 'original', label: 'Original filings', icon: Archive },
  { key: 'unique', label: 'Unique filing records', icon: Layers3 },
  { key: 'latest', label: 'Latest accounts year', icon: CalendarDays },
]

function OverviewCards({
  initialCapital,
  originalCount,
  uniqueCount,
  latestFinancialYear,
  incorporationDate,
}) {
  const values = {
    capital: formatINR(initialCapital),
    original: String(originalCount),
    unique: String(uniqueCount),
    latest: latestFinancialYear ? `FY ${latestFinancialYear}` : 'Not available',
  }

  return (
    <section className="overview-section page-section" id="overview" aria-labelledby="overview-title">
      <div className="section-heading">
        <div>
          <p className="section-kicker">AT A GLANCE</p>
          <h2 id="overview-title">Company overview</h2>
        </div>
        <p className="section-caption">
          Filing record begins {formatFilingDate(incorporationDate, { short: true })}
        </p>
      </div>
      <div className="overview-grid">
        {cards.map(({ key, label, icon: Icon }) => (
          <article className="overview-card" key={key}>
            <div className="overview-card-top">
              <span>{label}</span>
              <Icon size={17} strokeWidth={1.7} aria-hidden="true" />
            </div>
            <strong>{values[key]}</strong>
            {key === 'original' && (
              <small>All records, including repeated filings</small>
            )}
            {key === 'unique' && (
              <small>Exact duplicates represented once</small>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

export default OverviewCards
