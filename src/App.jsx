import { lazy, Suspense, useEffect, useMemo, useState } from 'react'
import { AlertTriangle, LoaderCircle, RefreshCw } from 'lucide-react'
import './App.css'
import CompanyHeader from './components/CompanyHeader.jsx'
import CompanyTimeline from './components/CompanyTimeline.jsx'
import DataQualityPanel from './components/DataQualityPanel.jsx'
import FileUploadControl from './components/FileUploadControl.jsx'
import FilingExplorer from './components/FilingExplorer.jsx'
import OverviewCards from './components/OverviewCards.jsx'
import { loadFilings } from './data/loadFilings.js'
import { hasAccountsFilings, readUploadedFilings } from './data/parseFilings.js'
import { prepareDashboardData } from './data/prepareDashboardData.js'
import { buildCompanySummary } from './utils/companySummary.js'

const FinancialSection = lazy(() => import('./components/FinancialSection.jsx'))

function downloadOriginalJson(originalText, companyName) {
  const fileName = `${companyName || 'company'}-filings.json`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  const objectUrl = URL.createObjectURL(
    new Blob([originalText], { type: 'application/json' }),
  )
  const link = document.createElement('a')
  link.href = objectUrl
  link.download = fileName
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 0)
}

function App() {
  const [loaded, setLoaded] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [retry, setRetry] = useState(0)
  const [dataSource, setDataSource] = useState('sample')
  const [uploadError, setUploadError] = useState('')
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    let active = true

    loadFilings()
      .then((result) => {
        if (active) setLoaded(result)
      })
      .catch((loadError) => {
        if (active) {
          setLoaded(null)
          setError(loadError instanceof Error ? loadError.message : 'Unable to load filing data.')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [retry])

  const handleUploadFile = async (file) => {
    setUploadError('')
    setUploading(true)
    try {
      const uploaded = await readUploadedFilings(file)
      setLoaded(uploaded)
      setError('')
      setDataSource('upload')
      setLoading(false)
    } catch (uploadFailure) {
      setUploadError(
        uploadFailure instanceof Error
          ? uploadFailure.message
          : 'The selected file could not be processed.',
      )
    } finally {
      setUploading(false)
    }
  }

  const handleRestoreSample = () => {
    setUploadError('')
    setDataSource('sample')
    setLoaded(null)
    setError('')
    setLoading(true)
    setRetry((value) => value + 1)
  }

  const dataset = loaded?.dataset ?? null
  useEffect(() => {
    if (dataset?.company?.trim()) document.title = dataset.company
  }, [dataset?.company])

  const dashboardData = useMemo(
    () => dataset ? prepareDashboardData(dataset) : null,
    [dataset],
  )

  if (loading) {
    return (
      <main className="state-screen" aria-live="polite">
        <div className="state-brand"><span className="brand-mark">F</span> filesure</div>
        <LoaderCircle className="state-spinner" size={26} aria-hidden="true" />
        <h1>Reading company filings</h1>
        <p>Loading the supplied filing record and preparing its timeline.</p>
      </main>
    )
  }

  if (error || !loaded || !dashboardData) {
    const retryLoading = () => {
      setError('')
      setLoading(true)
      setRetry((value) => value + 1)
    }

    return (
      <main className="state-screen" role="alert">
        <div className="state-brand"><span className="brand-mark">F</span> filesure</div>
        <AlertTriangle className="state-error-icon" size={28} aria-hidden="true" />
        <h1>Filing data unavailable</h1>
        <p>{error || 'The company filing data could not be prepared.'}</p>
        {uploadError && <p className="upload-feedback upload-error" role="alert">{uploadError}</p>}
        <div className="state-actions">
          <button className="button button-primary" type="button" onClick={retryLoading}>
            <RefreshCw size={16} aria-hidden="true" />
            Try again
          </button>
          <FileUploadControl onFileSelect={handleUploadFile} disabled={uploading} />
        </div>
      </main>
    )
  }

  const { canonicalized, issues, financialSeries, timelineGroups, corrections } = dashboardData
  const normalizedRecords = canonicalized.normalizedRecords
  const incorporation = normalizedRecords.find((record) =>
    record.raw &&
    typeof record.raw === 'object' &&
    !Array.isArray(record.raw) &&
    String(record.raw.form ?? '').trim().toLowerCase() === 'incorporation',
  )
  const initialCapital = incorporation?.raw?.capital_inr ?? null
  const latestFinancialYear = financialSeries.length > 0
    ? financialSeries[financialSeries.length - 1].financialYear
    : null
  const incorporationDate = incorporation?.filedDate ?? null
  const hasAccounts = hasAccountsFilings(dataset.filings)
  const revisedFilingIds = new Set(
    issues
      .filter((issue) => issue.type === 'revised-accounts')
      .flatMap((issue) => issue.filingIds),
  )
  const primaryFinancialKeys = new Set(
    financialSeries.map((record) => `${record.financialYear}:${record.filingId}`),
  )
  const duplicateByIndex = new Map(
    canonicalized.duplicates.map((duplicate) => [duplicate.originalIndex, duplicate]),
  )
  const correctedFinancialKeys = new Set(
    corrections.map((correction) => `${correction.financialYear}:${correction.filingId}`),
  )
  const summary = buildCompanySummary(financialSeries)

  return (
    <div className="app-shell">
      <CompanyHeader
        companyName={dataset.company}
        note={dataset.note}
        incorporationDate={incorporationDate}
        summary={summary}
        onDownload={() => downloadOriginalJson(loaded.originalText, dataset.company)}
        onUploadFile={handleUploadFile}
        onRestoreSample={handleRestoreSample}
        isSampleData={dataSource === 'sample'}
        uploading={uploading}
        uploadError={uploadError}
      />
      <main>
        <OverviewCards
          initialCapital={initialCapital}
          originalCount={dataset.filings.length}
          uniqueCount={canonicalized.canonicalRecords.length}
          latestFinancialYear={latestFinancialYear}
          incorporationDate={incorporationDate}
        />
        <Suspense fallback={<div className="chart-loading">Preparing financial chart…</div>}>
          <FinancialSection
            series={financialSeries}
            issues={issues}
            revisedFilingIds={revisedFilingIds}
            corrections={corrections}
            hasAccountsFilings={hasAccounts}
          />
        </Suspense>
        <CompanyTimeline
          groups={timelineGroups}
          primaryFinancialKeys={primaryFinancialKeys}
          revisedFilingIds={revisedFilingIds}
          correctedFinancialKeys={correctedFinancialKeys}
        />
        <DataQualityPanel issues={issues} corrections={corrections} />
        <FilingExplorer
          records={normalizedRecords}
          duplicateByIndex={duplicateByIndex}
          revisedFilingIds={revisedFilingIds}
          primaryFinancialKeys={primaryFinancialKeys}
          correctedFinancialKeys={correctedFinancialKeys}
        />
      </main>
      <footer className="page-footer">
        <span>FileSure · Company filing intelligence</span>
      </footer>
    </div>
  )
}

export default App
