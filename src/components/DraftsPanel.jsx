import React, { useEffect, useState } from 'react'
import { saveNamedDraft, listNamedDrafts, loadNamedDraft, deleteNamedDraft } from '../utils/storage'

export default function DraftsPanel({ currentDraft, onLoad, theme = 'light' }) {
  const [name, setName] = useState('')
  const [filter, setFilter] = useState('')
  const [sort, setSort] = useState('updatedDesc')
  const [items, setItems] = useState([])
  const [msg, setMsg] = useState('')

  useEffect(() => refresh(), [])

  function refresh() {
    const list = listNamedDrafts()
    setItems(list)
  }

  function handleSave() {
    const draftName = name.trim() || (`Draft ${new Date().toLocaleString()}`)
    const ok = saveNamedDraft(draftName, currentDraft)
    if (ok) {
      setMsg('Saved')
      setTimeout(() => setMsg(''), 1200)
      setName('')
      refresh()
    }
  }

  function handleLoad(n) {
    const d = loadNamedDraft(n)
    if (d) onLoad(d)
  }

  function handleDelete(n) {
    deleteNamedDraft(n)
    refresh()
  }

  const filtered = items.filter(it => {
    if (!filter) return true
    const f = filter.toLowerCase()
    return it.name.toLowerCase().includes(f) || (it.draft && (it.draft.applicantName || '').toLowerCase().includes(f)) || (it.draft && (it.draft.role || '').toLowerCase().includes(f))
  })

  const sorted = filtered.sort((a,b) => {
    if (sort === 'nameAsc') return a.name.localeCompare(b.name)
    if (sort === 'nameDesc') return b.name.localeCompare(a.name)
    if (sort === 'updatedAsc') return new Date(a.updatedAt) - new Date(b.updatedAt)
    return new Date(b.updatedAt) - new Date(a.updatedAt)
  })

  const container = `p-4 rounded shadow ${theme === 'dark' ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-800'}`

  return (
    <div className={container}>
      <label className="block text-sm font-medium mb-2">Drafts</label>
      <div className="flex gap-2 mb-2">
        <input className="flex-1 p-2 border rounded" placeholder="Name (optional)" value={name} onChange={e=>setName(e.target.value)} />
        <button onClick={handleSave} className="px-3 py-2 bg-blue-600 text-white rounded">Save</button>
      </div>
      <div className="flex gap-2 mb-2">
        <input className="flex-1 p-2 border rounded" placeholder="Filter by name, applicant or role" value={filter} onChange={e=>setFilter(e.target.value)} />
        <select className="p-2 border rounded" value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="updatedDesc">Newest</option>
          <option value="updatedAsc">Oldest</option>
          <option value="nameAsc">Name A→Z</option>
          <option value="nameDesc">Name Z→A</option>
        </select>
      </div>

      <div className="space-y-2 max-h-48 overflow-auto">
        {sorted.length === 0 && <div className="text-sm text-gray-500">No drafts</div>}
        {sorted.map(it => (
          <div key={it.name} className="flex items-center justify-between p-2 border rounded">
            <div>
              <div className="font-medium">{it.name}</div>
              <div className="text-xs text-gray-500">{new Date(it.updatedAt).toLocaleString()} — {it.draft?.applicantName || '—'}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => handleLoad(it.name)} className="px-2 py-1 bg-green-600 text-white rounded">Load</button>
              <button onClick={() => handleDelete(it.name)} className="px-2 py-1 bg-red-100 text-red-700 rounded">Delete</button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-2 text-sm text-green-600">{msg}</div>
    </div>
  )
}
