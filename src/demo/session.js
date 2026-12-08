// ─────────────────────────────────────────────────────────────────────────────
// ISOLATED DEMO MODE — development aid only.
//
// Active in `vite dev` automatically, or in a built bundle only when
// VITE_ENABLE_DEMO=true is set at build time. In production builds without
// that flag, isDemoActive() is always false and the /demo page redirects.
//
// Everything demo-related lives in src/demo/. The only hooks into app code:
//   - src/lib/dataApi.js   (api proxy → demo impl when active)
//   - src/store/useStore.js (logout clears the demo session)
//   - src/components/ProtectedRoute.jsx (auth short-circuit per guard)
//   - src/pages/AdminPage.jsx (simulated console data/mutations)
//   - src/App.jsx           (/demo route)
// ─────────────────────────────────────────────────────────────────────────────

export const DEMO_ENABLED =
  import.meta.env.DEV || import.meta.env.VITE_ENABLE_DEMO === 'true'

const SESSION_KEY = 'ic-demo-session'
export const DB_KEY = 'ic-demo-db'

function loadPersisted() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function buildSession(p) {
  if (!p) return null
  const user = {
    id: `demo-${p.roleKey}`,
    email: p.email,
    user_metadata: { full_name: p.label, company_name: 'Demo Traders (Pvt) Ltd' },
  }
  return { ...p, user, fakeSession: { access_token: 'demo-token', user } }
}

let session = buildSession(loadPersisted())

export function startDemoSession({ email, label, roleKey, role, plan }) {
  const persisted = { email, label, roleKey, role, plan }
  session = buildSession(persisted)
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(persisted))
  } catch { /* ignore */ }
  return session
}

export const isDemoActive = () => DEMO_ENABLED && !!session
export const getDemoSession = () => (isDemoActive() ? session : null)
export const getDemoUser = () => getDemoSession()?.user ?? null
export const getDemoRole = () => getDemoSession()?.role ?? null

export function clearDemoSession() {
  session = null
  try {
    sessionStorage.removeItem(SESSION_KEY)
    sessionStorage.removeItem(DB_KEY)
  } catch { /* ignore */ }
}
