import React from 'react'

export default function ThemeToggle({ theme = 'light', onChange }) {
  return (
    <div className={`p-2 rounded ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow`}>
      <button
        type="button"
        onClick={() => onChange(theme === 'dark' ? 'light' : 'dark')}
        className={`px-3 py-1 rounded border ${theme === 'dark' ? 'border-gray-700 text-gray-100' : 'border-gray-200 text-gray-800'}`}
      >
        {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
      </button>
    </div>
  )
}
