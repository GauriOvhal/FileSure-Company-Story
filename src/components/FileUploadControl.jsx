import { Upload } from 'lucide-react'

function FileUploadControl({ onFileSelect, disabled = false }) {
  const handleChange = (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (file) onFileSelect(file)
  }

  return (
    <label className={`button button-secondary file-upload-control ${disabled ? 'is-disabled' : ''}`}>
      <Upload size={15} aria-hidden="true" />
      <span>Upload a filings JSON</span>
      <input
        type="file"
        accept=".json,application/json"
        aria-label="Upload a filings JSON"
        disabled={disabled}
        onChange={handleChange}
      />
    </label>
  )
}

export default FileUploadControl
