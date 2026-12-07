import { DEMO_DATA } from './demoData'

// ─────────────────────────────────────────────────────────────────────────────
// TEMPORARY — client-side demo session. Simulates auth + data with no backend.
// REMOVE together with DemoUsersPage before production.
// TODO(remove-demo-users): delete src/lib/demo.js + src/lib/demoData.js
// ─────────────────────────────────────────────────────────────────────────────

const STORAGE_KEY = 'invoice-chaser-demo-session'

function loadPersisted() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

let persisted = loadPersisted()

function buildSession(p) {
  if (!p) return null
  const user = {
    id: `demo-${p.roleKey}`,
    email: p.email,
    user_metadata: { full_name: p.label, company_name: 'Demo Traders' },
  }
  return {
    ...p,
    user,
    fakeSession: { access_token: 'demo-token', user },
  }
}

let session = buildSession(persisted)

export function startDemoSession({ email, label, roleKey, role, plan }) {
  persisted = { email, label, roleKey, role, plan }
  session = buildSession(persisted)
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(persisted))
  } catch { /* ignore */ }
  return session
}

export const isDemoActive = () => !!session
export const getDemoSession = () => session
export const getDemoUser = () => session?.user ?? null
export const getDemoRole = () => session?.role ?? null
export const getDemoPlan = () => session?.plan ?? 'professional'
export const getDemoData = () => DEMO_DATA

export function clearDemoSession() {
  persisted = null
  session = null
  try {
    sessionStorage.removeItem(STORAGE_KEY)
  } catch { /* ignore */ }
}
