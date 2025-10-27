import React, { useState, useEffect } from 'react'
import ToneSelector from './components/ToneSelector'
import RoleSelector from './components/RoleSelector'
import Editor from './components/Editor'
import Preview from './components/Preview'
import { loadDraft, saveDraft, clearDraft } from './utils/storage'
import ThemeToggle from './components/ThemeToggle'
import DraftsPanel from './components/DraftsPanel'

export default function App() {
  const [tone, setTone] = useState('Formal')
  const [role, setRole] = useState('Graduate Admission')
  // Default theme set to 'dark' so the app opens in dark mode by default
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    // load theme from localStorage
    try {
      const stored = localStorage.getItem('orbit_theme')
      if (stored) setTheme(stored)
      else {
        // prefer OS setting
        const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        setTheme(prefersDark ? 'dark' : 'light')
      }
    } catch (e) {}
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem('orbit_theme', theme)
    } catch (e) {}
    if (theme === 'dark') document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }, [theme])

  const [form, setForm] = useState({
    applicantName: '',
    relationship: 'Professor',
    durationKnown: '',
    institution: '',
    targetProgram: '',
    targetInstitution: '',
    fieldDomain: '',
    observedQualities: '',
    achievements: '',
    softTraits: '',
    anecdote: '',
    referrerName: '',
    referrerTitle: '',
    referrerEmail: '',
    lorType: 'Internship',
    recommendationStrength: 'Strong',
    strengths: '',
    examples: '',
    goal: 'Graduate Admission'
  })

  // Load draft on mount
  useEffect(() => {
    const draft = loadDraft()
    if (draft) {
      setTone(draft.tone || 'Formal')
      setRole(draft.role || 'Graduate Admission')
      setForm(draft.form || form)
    }
  }, [])

  // Auto-save to LocalStorage when relevant state changes
  useEffect(() => {
    saveDraft({ tone, role, form })
  }, [tone, role, form])

  return (
    <div className={`${theme === 'dark' ? 'bg-gray-900 text-gray-100' : 'bg-blue-50 text-gray-900'} min-h-screen p-6`}>
      <div className="max-w-6xl mx-auto">
        <header className="mb-6 text-center">
          <h1 className="text-3xl font-semibold">Professional Letter of Recommendation Generator</h1>
          <p className="text-sm text-gray-600 dark:text-gray-100 mt-1">Create personalized, credible letters of recommendation for college admissions, jobs, and scholarships</p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-1 space-y-4">
            <ThemeToggle theme={theme} onChange={setTheme} />
            <ToneSelector value={tone} onChange={setTone} theme={theme} />
            <RoleSelector value={role} onChange={(r) => { setRole(r); setForm(f => ({...f, goal: r})) }} theme={theme} />
            <Editor form={form} onChange={setForm} theme={theme} />
            <DraftsPanel currentDraft={{ tone, role, form }} onLoad={(d) => {
              // loaded named draft contains {tone,role,form} or older shape
              if (d.tone || d.role || d.form) {
                setTone(d.tone || 'Formal')
                setRole(d.role || 'Graduate Admission')
                setForm(d.form || d)
              } else {
                setForm(d)
              }
            }} theme={theme} />

            <div className={`p-4 rounded shadow ${theme === 'dark' ? 'bg-gray-800 text-gray-100' : 'bg-white'}`}>
              <button
                type="button"
                onClick={() => {
                  clearDraft()
                  setTone('Formal')
                  setRole('Graduate Admission')
                  setForm({
                    applicantName: '',
                    relationship: 'Professor',
                    durationKnown: '',
                    institution: '',
                    targetProgram: '',
                    targetInstitution: '',
                    fieldDomain: '',
                    observedQualities: '',
                    achievements: '',
                    softTraits: '',
                    anecdote: '',
                    referrerName: '',
                    referrerTitle: '',
                    referrerEmail: '',
                    lorType: 'Internship',
                    recommendationStrength: 'Strong',
                    strengths: '',
                    examples: '',
                    goal: 'Graduate Admission'
                  })
                }}
                className="w-full inline-flex justify-center items-center px-3 py-2 bg-red-50 text-red-700 border border-red-100 rounded hover:bg-red-100"
              >
                Clear Draft
              </button>
            </div>
          </div>

          <div className="md:col-span-2">
            <Preview tone={tone} role={role} form={form} theme={theme} />
          </div>
        </div>
      </div>
    </div>
  )
}
