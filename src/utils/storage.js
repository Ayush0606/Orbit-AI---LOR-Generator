const DRAFT_KEY = 'orbit_lor_plus_draft_v1'
const NAMED_DRAFTS_KEY = 'orbit_lor_plus_named_drafts_v1'

export function saveDraft(draft) {
  try {
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft))
  } catch (e) {
    // ignore localStorage errors
  }
}

export function loadDraft() {
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    return raw ? JSON.parse(raw) : null
  } catch (e) {
    return null
  }
}

export function clearDraft() {
  try { localStorage.removeItem(DRAFT_KEY) } catch (e) {}
}

// Named draft management (multiple drafts)
function _readNamed() {
  try {
    const raw = localStorage.getItem(NAMED_DRAFTS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    return []
  }
}

function _writeNamed(list) {
  try {
    localStorage.setItem(NAMED_DRAFTS_KEY, JSON.stringify(list))
  } catch (e) {}
}

export function saveNamedDraft(name, draft) {
  if (!name) return false
  const list = _readNamed()
  const now = new Date().toISOString()
  // replace if exists
  const idx = list.findIndex(d => d.name === name)
  const item = { name, draft, updatedAt: now }
  if (idx >= 0) list[idx] = item
  else list.push(item)
  _writeNamed(list)
  return true
}

export function listNamedDrafts() {
  return _readNamed()
}

export function loadNamedDraft(name) {
  const list = _readNamed()
  const item = list.find(d => d.name === name)
  return item ? item.draft : null
}

export function deleteNamedDraft(name) {
  const list = _readNamed()
  const out = list.filter(d => d.name !== name)
  _writeNamed(out)
}
