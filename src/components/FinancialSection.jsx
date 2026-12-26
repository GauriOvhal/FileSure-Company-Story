import { ArrowDownRight, ArrowUpRight, CircleAlert, TrendingUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { parseFinancialYear } from '../utils/normalizeData.js'
import {
  formatLakhs,
  formatPercent,
  formatProfit,
  formatSignedLakhs,
} from '../utils/filingPresentation.js'

function buildChartData(series, issues, corrections) {
  const missingYears = new Set(
    issues
      .filter((issue) => issue.type === 'missing-financial-year')
      .map((issue) => issue.financialYear),
  )
  const correctionsByYear = new Map(
    corrections.map((correction) => [correction.financialYear, correction]),
  )
  const chartData = []

  series.forEach((row, index) => {
    if (index > 0) {
      const previousYear = parseFinancialYear(series[index - 1].financialYear)
      const currentYear = parseFinancialYear(row.financialYear)
      for (let year = previousYear + 1; year < currentYear; year += 1) {
        const financialYear = `${year}-${String((year + 1) % 100).padStart(2, '0')}`
        if (missingYears.has(financialYear)) {
          chartData.push({
            financialYear,
            revenueLakhs: null,
            profitLakhs: null,
            isMissing: true,
          })
        }
      }
    }

    chartData.push({
      ...row,
      isMissing: false,
      correction: correctionsByYear.get(row.financialYear) ?? null,
      isCorrected: correctionsByYear.has(row.financialYear),
    })
  })

  return chartData
}

function FinancialTooltip({ active, payload, label, missingFinancialYears }) {
  if (!active) return null
  if (missingFinancialYears.has(label)) {
    return (
      <div className="chart-tooltip">
        <strong>FY {label}</strong>
        <p>No Accounts filing found. This year is not represented as zero.</p>
      </div>
    )
  }
  if (!payload?.length) return null
  const row = payload[0]?.payload

  return (
    <div className="chart-tooltip">
      <strong>FY {label}</strong>
      <p><span className="tooltip-dot revenue-dot" />Revenue <b>{formatLakhs(row.revenueLakhs)}</b></p>
      <p><span className={`tooltip-dot ${row.profitLakhs < 0 ? 'loss-dot' : 'profit-dot'}`} />
        <b>{formatProfit(row.profitLakhs)}</b>
      </p>
      {row.filingId && <small>Primary filing {row.filingId}</small>}
      {row.correction && (
        <div className="tooltip-correction">
          <strong>Corrected by us</strong>
          <p>Filed revenue {formatLakhs(row.correction.filedRevenue)}; {formatProfit(row.correction.filedProfit)}.</p>
          <p>{row.correction.reason}</p>
        </div>
      )}
    </div>
  )
}

function ChangeNote({ metric, change }) {
  if (!change?.isConsecutive || change[metric].changeLakhs === null) {
    return <span className="change-note muted">No consecutive-year comparison</span>
  }

  const amount = change[metric].changeLakhs
  const percent = change[metric].changePercent
  const Icon = amount < 0 ? ArrowDownRight : ArrowUpRight
  return (
    <span className={`change-note ${amount < 0 ? 'negative' : 'positive'}`}>
      <Icon size={14} aria-hidden="true" />
      {formatSignedLakhs(amount)}
      {percent !== null && ` · ${formatPercent(percent)}`}
      <span className="sr-only"> compared with the previous consecutive financial year</span>
    </span>
  )
}

function FinancialSection({
  series,
  issues,
  revisedFilingIds,
  corrections,
  hasAccountsFilings,
}) {
  const [compactTicks, setCompactTicks] = useState(false)
  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 680px)')
    const updateCompactTicks = () => setCompactTicks(mediaQuery.matches)
    updateCompactTicks()
    mediaQuery.addEventListener('change', updateCompactTicks)
    return () => mediaQuery.removeEventListener('change', updateCompactTicks)
  }, [])

  const chartData = buildChartData(series, issues, corrections)
  const latest = series[series.length - 1]
  const missingYears = issues.filter((issue) => issue.type === 'missing-financial-year')
  const missingFinancialYears = new Set(missingYears.map((issue) => issue.financialYear))
  // Keep alternate labels on phones, but never omit a missing-year marker.
  const compactTickYears = chartData
    .filter((row, index) => index % 2 === 0 || row.isMissing)
    .map((row) => row.financialYear)

  return (
    <section className="page-section financial-section" id="financials" aria-labelledby="financial-title">
      <div className="section-heading">
        <div>
          <p className="section-kicker">PERFORMANCE</p>
          <h2 id="financial-title">Financial story</h2>
        </div>
        <p className="section-caption">INR values · shown in lakhs · primary Accounts filings</p>
      </div>

      <div className="financial-layout">
        <article className="chart-panel">
          <div className="panel-heading">
            <div>
              <h3>Revenue and profit</h3>
              <p>Annual figures from the selected primary filing for each financial year.</p>
            </div>
            <div className="chart-legend" aria-label="Chart legend">
              <span><i className="legend-swatch revenue-swatch" />Revenue</span>
              <span><i className="legend-swatch profit-swatch" />Profit</span>
              <span><i className="legend-swatch loss-swatch" />Loss</span>
            </div>
          </div>

          {series.length === 0 ? (
            <div className="chart-empty">
              <TrendingUp size={22} aria-hidden="true" />
              <p>
                {hasAccountsFilings
                  ? 'Accounts filings were found, but none has a usable financial year to chart.'
                  : 'No Accounts filings were found in this file. Company details and other filing records are still available.'}
              </p>
            </div>
          ) : (
            <div className="chart-wrap">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 14, right: 12, bottom: 4, left: 0 }} barGap={5}>
                  <CartesianGrid vertical={false} stroke="#e8e7df" strokeDasharray="3 5" />
                  <XAxis
                    dataKey="financialYear"
                    ticks={compactTicks ? compactTickYears : undefined}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#66716e', fontSize: compactTicks ? 9 : 10 }}
                    tickFormatter={(year) =>
                      `FY${year.slice(-2)}${missingFinancialYears.has(year) ? '*' : ''}`
                    }
                    interval={0}
                    minTickGap={0}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#75807c', fontSize: 11 }}
                    tickFormatter={(value) => `₹${value}`}
                    width={56}
                  />
                  <ReferenceLine y={0} stroke="#77827d" />
                  <Tooltip
                    content={(props) => (
                      <FinancialTooltip {...props} missingFinancialYears={missingFinancialYears} />
                    )}
                    cursor={{ fill: '#eff3ef' }}
                  />
                  <Bar dataKey="revenueLakhs" name="Revenue" maxBarSize={32} radius={[3, 3, 0, 0]}>
                    {chartData.map((row) => (
                      <Cell
                        key={`revenue-${row.financialYear}`}
                        fill={row.isMissing ? 'transparent' : row.isCorrected ? '#145f55' : '#1f8978'}
                      />
                    ))}
                  </Bar>
                  <Bar dataKey="profitLakhs" name="Profit" maxBarSize={18} radius={[3, 3, 0, 0]}>
                    {chartData.map((row) => (
                      <Cell
                        key={`profit-${row.financialYear}`}
                        fill={row.isMissing ? 'transparent' : row.profitLakhs < 0 ? '#c65c4a' : row.isCorrected ? '#5d8a70' : '#91b9a2'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {missingYears.length > 0 && (
            <p className="chart-footnote">
              <CircleAlert size={14} aria-hidden="true" />
              * Missing Accounts year{missingYears.length > 1 ? 's' : ''}: {missingYears.map((issue) => `FY ${issue.financialYear}`).join(', ')}. No zero values have been inserted.
            </p>
          )}
          {corrections.map((correction) => (
            <article className="correction-card" key={`${correction.financialYear}-${correction.filingId}`}>
              <div className="correction-card-heading">
                <span className="correction-label">Corrected by us</span>
                <strong>FY {correction.financialYear} · {correction.filingId}</strong>
              </div>
              <p>
                Filed: revenue {formatLakhs(correction.filedRevenue)}, {formatProfit(correction.filedProfit)}.
                {' '}Financial view: revenue {formatLakhs(correction.correctedRevenueLakhs)}, {formatProfit(correction.correctedProfitLakhs)}.
              </p>
              <p><strong>Reason:</strong> {correction.reason}</p>
            </article>
          ))}
          {corrections.length > 0 && (
            <p className="correction-footnote">Corrected figures above are for display only; the source filing and JSON download are unchanged.</p>
          )}
        </article>

        <aside className="financial-insights" aria-label="Latest financial insights">
          <p className="section-kicker">LATEST AVAILABLE</p>
          {latest ? (
            <>
              <h3>FY {latest.financialYear}</h3>
              <div className="insight-metric">
                <span>Revenue</span>
                <strong>{formatLakhs(latest.revenueLakhs)}</strong>
                <ChangeNote metric="revenue" change={latest.yearOverYear} />
              </div>
              <div className="insight-metric">
                <span>{latest.profitLakhs < 0 ? 'Loss' : 'Profit'}</span>
                <strong className={latest.profitLakhs < 0 ? 'text-loss' : 'text-positive'}>
                  {formatLakhs(Math.abs(latest.profitLakhs))}
                </strong>
                <ChangeNote metric="profit" change={latest.yearOverYear} />
              </div>
              <p className="source-note">
                Primary filing {latest.filingId || 'ID unavailable'}.
                {revisedFilingIds.has(latest.filingId) ? ' This record is explicitly marked revised.' : ''}
              </p>
            </>
          ) : (
            <p className="empty-copy">No financial year is available in the Accounts filings.</p>
          )}
        </aside>
      </div>
    </section>
  )
}

export default FinancialSection
