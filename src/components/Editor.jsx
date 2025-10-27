import React, { useState } from 'react'

export default function Editor({ form, onChange, theme = 'light' }) {
  const update = (patch) => onChange({ ...form, ...patch })

  const container = `p-4 rounded shadow space-y-3 ${theme === 'dark' ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-800'}`
  const inputClass = `flex-1 p-2 border rounded ${theme === 'dark' ? 'bg-gray-700 text-gray-100 border-gray-600' : 'bg-white text-gray-800'}`
  const clearBtnClass = `ml-2 text-sm ${theme === 'dark' ? 'text-gray-300 hover:text-gray-100' : 'text-gray-500 hover:text-gray-800'}`

  const ClearButton = ({ onClick }) => (
    <button
      type="button"
      onClick={onClick}
      aria-label="Clear field"
      className={clearBtnClass}
    >
      ×
    </button>
  )

  const [touched, setTouched] = useState({})
  const markTouched = (k) => setTouched(t => ({ ...t, [k]: true }))
  const isMissing = (k) => !form[k] || (typeof form[k] === 'string' && form[k].trim() === '')

  return (
    <div className={container}>
      <div>
        <label className="block text-sm font-medium text-gray-700">Applicant Name <span className="text-red-600">*</span></label>
        <div className="flex items-center">
          <input className={`${inputClass} ${touched.applicantName && isMissing('applicantName') ? 'border-red-500' : ''}`} value={form.applicantName} onChange={e => update({ applicantName: e.target.value })} onBlur={() => markTouched('applicantName')} />
          <ClearButton onClick={() => update({ applicantName: '' })} />
        </div>
        {touched.applicantName && isMissing('applicantName') && <div className="text-xs text-red-500 mt-1">Applicant name is required</div>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Your Relationship <span className="text-red-600">*</span></label>
        <div className="flex items-center">
          <input className={`${inputClass} ${touched.relationship && isMissing('relationship') ? 'border-red-500' : ''}`} value={form.relationship} onChange={e => update({ relationship: e.target.value })} onBlur={() => markTouched('relationship')} />
          <ClearButton onClick={() => update({ relationship: '' })} />
        </div>
        {touched.relationship && isMissing('relationship') && <div className="text-xs text-red-500 mt-1">Relationship is required</div>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Duration Known <span className="text-red-600">*</span></label>
        <div className="flex items-center">
          <input className={`${inputClass} ${touched.durationKnown && isMissing('durationKnown') ? 'border-red-500' : ''}`} value={form.durationKnown} onChange={e => update({ durationKnown: e.target.value })} onBlur={() => markTouched('durationKnown')} />
          <ClearButton onClick={() => update({ durationKnown: '' })} />
        </div>
        {touched.durationKnown && isMissing('durationKnown') && <div className="text-xs text-red-500 mt-1">Duration is required</div>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Your Institution / Company <span className="text-red-600">*</span></label>
        <div className="flex items-center">
          <input className={`${inputClass} ${touched.institution && isMissing('institution') ? 'border-red-500' : ''}`} value={form.institution} onChange={e => update({ institution: e.target.value })} onBlur={() => markTouched('institution')} />
          <ClearButton onClick={() => update({ institution: '' })} />
        </div>
        {touched.institution && isMissing('institution') && <div className="text-xs text-red-500 mt-1">Institution/company is required</div>}
      </div>

      <hr />

      <div>
        <label className="block text-sm font-medium text-gray-700">Target Program / Role <span className="text-red-600">*</span></label>
        <div className="flex items-center">
          <input className={`${inputClass} ${touched.targetProgram && isMissing('targetProgram') ? 'border-red-500' : ''}`} value={form.targetProgram} onChange={e => update({ targetProgram: e.target.value })} onBlur={() => markTouched('targetProgram')} />
          <ClearButton onClick={() => update({ targetProgram: '' })} />
        </div>
        {touched.targetProgram && isMissing('targetProgram') && <div className="text-xs text-red-500 mt-1">Target program/role is required</div>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Target Institution <span className="text-red-600">*</span></label>
        <div className="flex items-center">
          <input className={`${inputClass} ${touched.targetInstitution && isMissing('targetInstitution') ? 'border-red-500' : ''}`} value={form.targetInstitution} onChange={e => update({ targetInstitution: e.target.value })} onBlur={() => markTouched('targetInstitution')} />
          <ClearButton onClick={() => update({ targetInstitution: '' })} />
        </div>
        {touched.targetInstitution && isMissing('targetInstitution') && <div className="text-xs text-red-500 mt-1">Target institution is required</div>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Field / Domain <span className="text-red-600">*</span></label>
        <div className="flex items-center">
          <input className={`${inputClass} ${touched.fieldDomain && isMissing('fieldDomain') ? 'border-red-500' : ''}`} value={form.fieldDomain} onChange={e => update({ fieldDomain: e.target.value })} onBlur={() => markTouched('fieldDomain')} />
          <ClearButton onClick={() => update({ fieldDomain: '' })} />
        </div>
        {touched.fieldDomain && isMissing('fieldDomain') && <div className="text-xs text-red-500 mt-1">Field/domain is required</div>}
      </div>

      <hr />

      <div>
        <label className="block text-sm font-medium text-gray-700">Observed Qualities <span className="text-red-600">*</span></label>
        <div className="flex items-center">
          <input className={`${inputClass} ${touched.observedQualities && isMissing('observedQualities') ? 'border-red-500' : ''}`} value={form.observedQualities} onChange={e => update({ observedQualities: e.target.value })} onBlur={() => markTouched('observedQualities')} />
          <ClearButton onClick={() => update({ observedQualities: '' })} />
        </div>
        {touched.observedQualities && isMissing('observedQualities') && <div className="text-xs text-red-500 mt-1">Observed qualities are required</div>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Specific Achievements / Projects <span className="text-red-600">*</span></label>
        <div className="flex items-center">
          <input className={`${inputClass} ${touched.achievements && isMissing('achievements') ? 'border-red-500' : ''}`} value={form.achievements} onChange={e => update({ achievements: e.target.value })} onBlur={() => markTouched('achievements')} />
          <ClearButton onClick={() => update({ achievements: '' })} />
        </div>
        {touched.achievements && isMissing('achievements') && <div className="text-xs text-red-500 mt-1">Achievements/projects are required</div>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Soft Traits / Character</label>
        <div className="flex items-center">
          <input className={inputClass} value={form.softTraits} onChange={e => update({ softTraits: e.target.value })} />
          <ClearButton onClick={() => update({ softTraits: '' })} />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Specific Anecdote or Instance</label>
        <div className="flex items-start">
          <textarea rows={4} className={`${inputClass} resize-none`} value={form.anecdote} onChange={e => update({ anecdote: e.target.value })} />
          <div className="ml-2">
            <ClearButton onClick={() => update({ anecdote: '' })} />
          </div>
        </div>
      </div>

      <hr />

      <div>
        <label className="block text-sm font-medium text-gray-700">Your Name <span className="text-red-600">*</span></label>
        <div className="flex items-center">
          <input className={`${inputClass} ${touched.referrerName && isMissing('referrerName') ? 'border-red-500' : ''}`} value={form.referrerName} onChange={e => update({ referrerName: e.target.value })} onBlur={() => markTouched('referrerName')} />
          <ClearButton onClick={() => update({ referrerName: '' })} />
        </div>
        {touched.referrerName && isMissing('referrerName') && <div className="text-xs text-red-500 mt-1">Your name is required</div>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Your Title / Position <span className="text-red-600">*</span></label>
        <div className="flex items-center">
          <input className={`${inputClass} ${touched.referrerTitle && isMissing('referrerTitle') ? 'border-red-500' : ''}`} value={form.referrerTitle} onChange={e => update({ referrerTitle: e.target.value })} onBlur={() => markTouched('referrerTitle')} />
          <ClearButton onClick={() => update({ referrerTitle: '' })} />
        </div>
        {touched.referrerTitle && isMissing('referrerTitle') && <div className="text-xs text-red-500 mt-1">Your title/position is required</div>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Your Email (optional)</label>
        <div className="flex items-center">
          <input className={inputClass} value={form.referrerEmail} onChange={e => update({ referrerEmail: e.target.value })} />
          <ClearButton onClick={() => update({ referrerEmail: '' })} />
        </div>
      </div>

      <hr />

      <div>
        <label className="block text-sm font-medium text-gray-700">LOR Type</label>
        <div className="flex items-center">
          <select className={inputClass} value={form.lorType} onChange={e => update({ lorType: e.target.value })}>
            <option>Internship</option>
            <option>Job</option>
            <option>Graduate Admission</option>
            <option>Other</option>
          </select>
          <ClearButton onClick={() => update({ lorType: 'Internship' })} />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Recommendation Strength</label>
        <div className="flex items-center">
          <select className={inputClass} value={form.recommendationStrength} onChange={e => update({ recommendationStrength: e.target.value })}>
            <option>Very Strong</option>
            <option>Strong</option>
            <option>Recommended</option>
            <option>Neutral</option>
          </select>
          <ClearButton onClick={() => update({ recommendationStrength: 'Strong' })} />
        </div>
      </div>
    </div>
  )
}
