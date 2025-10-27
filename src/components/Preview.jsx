import React, {useMemo, useState} from 'react'
import { renderTemplate } from '../templates'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

const REQUIRED_FIELDS = [
  ['applicantName', 'Applicant Name'],
  ['relationship', 'Your Relationship'],
  ['durationKnown', 'Duration Known'],
  ['institution', 'Your Institution/Company'],
  ['targetProgram', 'Target Program/Role'],
  ['targetInstitution', 'Target Institution'],
  ['fieldDomain', 'Field/Domain'],
  ['observedQualities', 'Observed Qualities'],
  ['achievements', 'Specific Achievements/Projects'],
  ['referrerName', 'Your Name'],
  ['referrerTitle', 'Your Title/Position']
]

export default function Preview({ tone, role, form, theme = 'light' }) {
  const letter = useMemo(() => renderTemplate({ tone, role, form }), [tone, role, form])
  const [copied, setCopied] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')

  const missing = REQUIRED_FIELDS.filter(([key]) => !form[key] || form[key].trim() === '').map(([,label]) => label)
  const isValid = missing.length === 0

  async function copyToClipboard() {
    if (!isValid) return
    try {
      setProcessing(true)
      setError('')
      await navigator.clipboard.writeText(letter)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch (e) {
      console.error('copy failed', e)
      setError('Copy failed')
      setTimeout(() => setError(''), 2000)
    } finally {
      setProcessing(false)
    }
  }

  async function downloadPdf() {
    if (!isValid) return
    try {
      setProcessing(true)
      setError('')
      const element = document.getElementById('lor-preview-content')
      // Use a higher scale for better quality
      const canvas = await html2canvas(element, { scale: 2, useCORS: true })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const imgProps = pdf.getImageProperties(imgData)
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      const filename = `${form.applicantName || 'letter'}.pdf`
      pdf.save(filename)
    } catch (e) {
      console.error('PDF generation failed', e)
      setError('PDF generation failed')
      setTimeout(() => setError(''), 2500)
    } finally {
      setProcessing(false)
    }
  }

  const container = `p-4 rounded shadow min-h-[320px] ${theme === 'dark' ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-800'}`
  return (
    <div className={container}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium">Instant Preview</h2>
        <div className="flex items-center gap-2">
          {!isValid && (
            <div className="text-sm text-red-600 mr-2">Missing: {missing.join(', ')}</div>
          )}
          <button onClick={copyToClipboard} disabled={!isValid || processing} className={`px-3 py-1 rounded ${isValid && !processing ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
            {processing ? 'Working...' : (copied ? 'Copied' : 'Copy')}
          </button>
          <button onClick={downloadPdf} disabled={!isValid || processing} className={`px-3 py-1 rounded ${isValid && !processing ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-400'}`}>
            {processing ? 'Working...' : 'Download PDF'}
          </button>
          {error && <div className="text-sm text-red-500 ml-2">{error}</div>}
        </div>
      </div>

      <div id="lor-preview-content" className={`prose max-w-none whitespace-pre-wrap p-4 rounded ${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-white text-gray-800'}`}>
        {letter}
      </div>
    </div>
  )
}
