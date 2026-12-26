import { ArrowDownToLine, Building2, RotateCcw } from 'lucide-react'
import FileUploadControl from './FileUploadControl.jsx'
import { formatFilingDate } from '../utils/filingPresentation.js'

const navigation = [
  ['Overview', '#overview'],
  ['Financials', '#financials'],
  ['Timeline', '#timeline'],
  ['Data quality', '#data-quality'],
  ['Filings', '#filings'],
]

function CompanyHeader({
  companyName,
  note,
  incorporationDate,
  summary,
  onDownload,
  onUploadFile,
  onRestoreSample,
  isSampleData,
  uploading,
  uploadError,
}) {
  return (
    <header className="company-header">
      <div className="topbar">
        <a className="brand" href="#top" aria-label="FileSure home">
          <span className="brand-mark">F</span>
          <span>filesure</span>
          <span className="brand-product">INTELLIGENCE</span>
        </a>
        <div className="header-actions">
          {!isSampleData && (
            <button
              className="button button-secondary sample-button"
              type="button"
              onClick={onRestoreSample}
              disabled={uploading}
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>Use sample data</span>
            </button>
          )}
          <FileUploadControl onFileSelect={onUploadFile} disabled={uploading} />
          <button className="button button-secondary download-button" type="button" onClick={onDownload}>
            <ArrowDownToLine size={16} aria-hidden="true" />
            <span>Download filings JSON</span>
          </button>
        </div>
      </div>

      <nav className="section-nav" aria-label="Dashboard sections">
        {navigation.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </nav>

      <div className="company-intro" id="top">
        <div className="eyebrow"><Building2 size={14} aria-hidden="true" /> COMPANY FILING BRIEF</div>
        <div className="company-title-row">
          <div>
            <h1>{companyName || 'Company name unavailable'}</h1>
            <p className="incorporation-line">
              <span>Incorporated</span>
              <strong>{formatFilingDate(incorporationDate)}</strong>
            </p>
          </div>
          {typeof note === 'string' && note.trim() !== '' && (
            <span className="source-tag">{note}</span>
          )}
        </div>
        <p className="company-summary">{summary}</p>
        {uploadError && <p className="upload-feedback upload-error" role="alert">{uploadError}</p>}
        {uploading && <p className="upload-feedback" role="status">Reading the selected JSON in your browser…</p>}
      </div>
    </header>
  )
}

export default CompanyHeader
