import React from 'react'

const ROLES = ['Software Engineer', 'Research Intern', 'Graduate Admission', 'Job Application', 'Data Science Intern']

export default function RoleSelector({ value, onChange, theme = 'light' }) {
  const container = `p-4 rounded shadow ${theme === 'dark' ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-800'}`
  const selectClass = `w-full p-2 border rounded ${theme === 'dark' ? 'bg-gray-700 text-gray-100 border-gray-600' : 'bg-white text-gray-800'}`
  const labelClass = `block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-100' : 'text-gray-700'}`

  return (
    <div className={container}>
      <label className={labelClass}>Role / Goal</label>
      <select
        className={selectClass}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {ROLES.map(r => (
          <option key={r} value={r}>{r}</option>
        ))}
      </select>
    </div>
  )
}
