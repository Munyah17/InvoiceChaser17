import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { useTheme } from '../context/ThemeContext'
import { startDemoSession, DEMO_ENABLED } from './session'

// ─────────────────────────────────────────────────────────────────────────────
// ISOLATED DEMO MODE entry — dev-only (see src/demo/session.js). Simulates
// login entirely in the browser; all data/actions are served by src/demo/api.js
// and never reach Supabase. In production builds this page redirects to /.
// ─────────────────────────────────────────────────────────────────────────────
const DEMO_ROLES = [
  {
    role: 'Client',
    roleKey: 'user',
    roleValue: 'user',
    plan: 'professional',
    description: 'Standard customer dashboard — invoices, customers, reminders, BOQ/BOM.',
    landing: '/app/dashboard',
    personas: ['Demo Client', 'Tendai Moyo'],
  },
  {
    role: 'Admin',
    roleKey: 'admin',
    roleValue: 'admin',
    plan: 'business',
    description: 'Staff console — business ops, clients, revenue (no infra access).',
    landing: '/app/admin',
    personas: ['Demo Admin', 'Operations Lead'],
  },
  {
    role: 'Super Admin',
    roleKey: 'super_admin',
    roleValue: 'super_admin',
    plan: 'lifetime',
    description: 'Platform console — staff, roles, feature flags, infrastructure.',
    landing: '/app/console',
    personas: ['Demo Super Admin', 'Platform Owner'],
  },
]

const ROLE_COLORS = {
  user: 'bg-brand-50 dark:bg-brand-500/10 text-brand-700 dark:text-brand-300 border-brand-200 dark:border-brand-400/30',
  admin: 'bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-400/30',
  super_admin: 'bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-400/30',
}

export default function DemoPage() {
  const [loadingKey, setLoadingKey] = useState(null)
  const navigate = useNavigate()
  const { setUser, setSession, setUserRole, setUserPlan, setTrialEndsAt } = useStore()
  const { theme, toggleTheme } = useTheme()

  if (!DEMO_ENABLED) {
    return <Navigate to="/" replace />
  }

  const enterDemo = (demoRole, persona, key) => {
    setLoadingKey(key)
    const demoSession = startDemoSession({
      email: `${demoRole.roleKey}@demo.invoicechaser.app`,
      label: persona,
      roleKey: demoRole.roleKey,
      role: demoRole.roleValue,
      plan: demoRole.plan,
    })
    // Seed the store with the fake identity + paid plan (no trial banner/gate)
    setUser(demoSession.user)
    setSession(demoSession.fakeSession)
    setUserRole(demoRole.roleValue)
    setUserPlan(demoRole.plan)
    setTrialEndsAt(null)
    navigate(demoRole.landing)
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

        {/* Demo banner */}
        <div className="mb-8 rounded-2xl border border-amber-300 dark:border-amber-400/40 bg-amber-50 dark:bg-amber-500/10 px-5 py-4 flex items-start gap-3">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5"><path d="M12 9v4m0 4h.01M10.3 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.7 3.86a2 2 0 00-3.4 0z"/></svg>
          <div>
            <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">Demo mode — no backend</p>
            <p className="text-[13px] text-amber-700/80 dark:text-amber-300/70 mt-0.5">
              Sign-in is simulated in your browser and every action runs against local seed data — nothing touches Supabase. Changes persist until you sign out or clear site data. Disabled in production builds.
            </p>
          </div>
        </div>

        <div className="text-center mb-10">
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-[-0.02em] mb-3">Demo Users</h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-lg mx-auto text-[15px]">
            Pick a role and jump straight into a fully seeded dashboard — invoices, customers, reminders and payments included.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {DEMO_ROLES.map((u) => (
            <div key={u.roleKey} className="bg-white/85 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 backdrop-blur rounded-3xl p-6 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white">{u.role}</h2>
                <span className={`text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full border ${ROLE_COLORS[u.roleKey]}`}>
                  {u.roleKey.replace('_', ' ')}
                </span>
              </div>
              <p className="text-[12.5px] text-slate-500 dark:text-slate-400 leading-relaxed mb-4 flex-1">{u.description}</p>

              <div className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide mb-2">Plan: {u.plan}</div>
              <div className="space-y-2">
                {u.personas.map((persona) => {
                  const key = `${u.roleKey}-${persona}`
                  const busy = loadingKey === key
                  return (
                    <button
                      key={persona}
                      onClick={() => enterDemo(u, persona, key)}
                      disabled={busy}
                      className="w-full flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-white/[0.03] px-4 py-3 hover:border-brand-400 dark:hover:border-brand-400/50 hover:bg-brand-50/60 dark:hover:bg-brand-500/10 transition-all disabled:opacity-50"
                    >
                      <span className="text-[13px] font-medium text-slate-800 dark:text-slate-200 text-left">{persona}</span>
                      <span className="text-[11px] font-semibold text-brand-600 dark:text-brand-400 whitespace-nowrap">
                        {busy ? 'Entering…' : 'Enter →'}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-[12px] text-slate-400 dark:text-slate-500 mt-10">
          <Link to="/login" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Regular sign in</Link>
          {' · '}
          <Link to="/register" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Create real account</Link>
          {' · '}
          <Link to="/" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">Back to homepage</Link>
        </p>
      </div>
    </div>
  )
}
