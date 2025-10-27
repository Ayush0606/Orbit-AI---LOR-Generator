import React from 'react'

const TONES = ['Formal', 'Academic', 'Friendly', 'Concise']

export default function ToneSelector({ value, onChange, theme = 'light' }) {
  const container = `p-4 rounded shadow ${theme === 'dark' ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-800'}`
  return (
    <div className={container}>
      <label className="block text-sm font-medium text-gray-700 mb-2">Tone</label>
      <div className="flex gap-2">
        {TONES.map(t => (
          <button
            key={t}
            onClick={() => onChange(t)}
            className={`px-3 py-1 rounded border ${value === t ? 'bg-blue-600 text-white border-blue-700' : (theme === 'dark' ? 'bg-gray-700 text-gray-100' : 'bg-white text-gray-700')}`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  )
}
