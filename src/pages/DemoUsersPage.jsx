import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signIn } from '../lib/supabase'
import { useStore } from '../store/useStore'
import { useTheme } from '../context/ThemeContext'

// ─────────────────────────────────────────────────────────────────────────────
// TEMPORARY — hardcoded demo credentials for testing all user roles.
// REMOVE this page, its route in App.jsx, and this file before production.
// TODO(remove-demo-users): delete src/pages/DemoUsersPage.jsx + route
// ─────────────────────────────────────────────────────────────────────────────
const DEMO_USERS = [
  {
    role: 'Client',
    roleKey: 'user',
    description: 'Standard customer dashboard — invoices, customers, reminders.',
    landing: '/app/dashboard',
    credentials: [
      { label: 'Demo Client', email: 'demo.client@invoicechaser.app', password: 'demo1234' },
      // Register any account at /register to get a client login instantly.
    ],
  },
  {
    role: 'Admin',
    roleKey: 'admin',
    description: 'Staff console — business ops, clients, revenue (no infra access).',
    landing: '/app/admin',
    credentials: [
      { label: 'Admin', email: 'hello@munya.co.zw', password: 'griezmann17' },
    ],
  },
  {
    role: 'Super Admin',
    roleKey: 'super_admin',
    description: 'Platform console — staff, roles, feature flags, infrastructure.',
    landing: '/app/console',
    credentials: [
      // EDIT: set the real super-admin password before relying on this card.
      { label: 'Super Admin', email: 'munyamuzvidziwa19@gmail.com', password: 'CHANGE_ME' },
    ],
  },
]

const ROLE_COLORS = {
  user: 'bg-brand-50 dark:bg-brand-500/10 text-brand-700 dark:text-brand-300 border-brand-200 dark:border-brand-400/30',
  admin: 'bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-400/30',
  super_admin: 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-400/30',
}

export default function DemoUsersPage() {
  const [loadingKey, setLoadingKey] = useState(null)
  const [error, setError] = useState('')
  const [copiedKey, setCopiedKey] = useState(null)
  const navigate = useNavigate()
  const { setUser, setSession, loadRole } = useStore()
  const { theme, toggleTheme } = useTheme()

  const signInAs = async (cred, key) => {
    setError('')
    setLoadingKey(key)
    const { data, error: signInError } = await signIn(cred.email, cred.password)
    if (signInError || !data?.user) {
      setError(`Couldn't sign in as ${cred.label} (${cred.email}). Make sure this account exists in Supabase Auth.`)
      setLoadingKey(null)
      return
    }
    setUser(data.user)
    setSession(data.session)
    const role = await loadRole()
    navigate(
      role === 'super_admin' ? '/app/console'
      : role === 'admin' ? '/app/admin'
      : '/app/dashboard'
    )
  }

  const copy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(null), 1500)
    } catch {
      // clipboard unavailable — ignore
    }
  }

  return (
    <div className="relative min-h-screen bg-[#f7f9fc] dark:bg-[#060a13] py-12 px-4 sm:px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-brand-500/15 dark:bg-brand-600/20 blur-[120px] animate-drift" />
        <div className="absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full bg-indigo-400/15 dark:bg-indigo-500/15 blur-[120px] animate-drift" style={{ animationDelay: '-7s' }} />
      </div>

      <div className="relative max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-brand-400 text-white grid place-items-center shadow-[0_4px_14px_rgba(29,91,240,.35)]">
              <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            </div>
            <span className="font-display font-bold text-base tracking-tight text-slate-900 dark:text-white">
              Invoice<em className="not-italic text-gradient">Chaser</em>
            </span>
          </Link>
          <button
            onClick={toggleTheme}
            className="w-9 h-9 grid place-items-center rounded-xl text-slate-500 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-300 bg-white/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 transition-all"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-4 h-4"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
            )}
          </button>
        </div>

        {/* Temporary banner */}
        <div className="mb-8 rounded-2xl border border-amber-300 dark:border-amber-400/40 bg-amber-50 dark:bg-amber-500/10 px-5 py-4 flex items-start gap-3">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5"><path d="M12 9v4m0 4h.01M10.3 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.7 3.86a2 2 0 00-3.4 0z"/></svg>
          <div>
            <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">Temporary demo access</p>
            <p className="text-[13px] text-amber-700/80 dark:text-amber-300/70 mt-0.5">
              These credentials are hardcoded for testing and will be removed soon. Do not use in production.
            </p>
          </div>
        </div>

        <div className="text-center mb-10">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-[-0.02em] mb-3">Demo Users</h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-lg mx-auto text-[15px]">
            One-click sign in to test each dashboard. Accounts must exist in Supabase Auth — create a client account at{' '}
            <Link to="/register" className="text-brand-600 dark:text-brand-400 font-semibold hover:underline">/register</Link>{' '}
            if needed.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-400/30 rounded-xl text-[13px] text-red-600 dark:text-red-400 max-w-2xl mx-auto">
            {error}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-5">
          {DEMO_USERS.map((u) => (
            <div key={u.roleKey} className="bg-white/85 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 backdrop-blur rounded-3xl p-6 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">{u.role}</h2>
                <span className={`text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full border ${ROLE_COLORS[u.roleKey]}`}>
                  {u.roleKey.replace('_', ' ')}
                </span>
              </div>
              <p className="text-[12.5px] text-slate-500 dark:text-slate-400 leading-relaxed mb-5 flex-1">{u.description}</p>

              <div className="space-y-2 mb-5">
                {u.credentials.map((c) => {
                  const key = `${u.roleKey}-${c.email}`
                  const busy = loadingKey === key
                  return (
                    <div key={c.email} className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] p-3">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">{c.label}</span>
                        <button
                          onClick={() => copy(`${c.email} / ${c.password}`, key)}
                          className="text-[10.5px] font-medium text-brand-600 dark:text-brand-400 hover:underline"
                        >
                          {copiedKey === key ? 'Copied!' : 'Copy'}
                        </button>
                      </div>
                      <div className="text-[12.5px] font-mono text-slate-800 dark:text-slate-200 break-all">{c.email}</div>
                      <div className="text-[12.5px] font-mono text-slate-500 dark:text-slate-400">{c.password}</div>
                      <button
                        onClick={() => signInAs(c, key)}
                        disabled={busy}
                        className="mt-3 w-full py-2.5 rounded-xl bg-gradient-to-r from-brand-700 to-brand-500 text-white text-[13px] font-semibold hover:opacity-95 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {busy ? (
                          <>
                            <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
                            Signing in…
                          </>
                        ) : `Sign in as ${u.role}`}
                      </button>
                    </div>
                  )
                })}
              </div>

              {u.roleKey === 'user' && (
                <Link to="/register" className="text-center text-[12px] font-medium text-brand-600 dark:text-brand-400 hover:underline">
                  Don't have a client account? Register one
                </Link>
              )}
            </div>
          ))}
        </div>

        <p className="text-center text-[12px] text-slate-400 dark:text-slate-500 mt-10">
          <Link to="/login" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Regular sign in</Link>
          {' · '}
          <Link to="/" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Back to homepage</Link>
        </p>
      </div>
    </div>
  )
}
