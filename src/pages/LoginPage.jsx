import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { signIn } from '../lib/supabase'
import { useStore } from '../store/useStore'
import Button from '../components/Button'
import { useTheme } from '../context/ThemeContext'

const Logo = () => (
  <Link to="/" className="flex items-center gap-2.5 w-fit">
    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-600 to-brand-400 text-white grid place-items-center shadow-[0_4px_14px_rgba(29,91,240,.35)]">
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
    </div>
    <span className="font-display font-bold text-base tracking-tight text-slate-900 dark:text-white">
      Invoice<em className="not-italic text-gradient">Chaser</em>
    </span>
  </Link>
)

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { theme, toggleTheme } = useTheme()
  const { setUser, setSession, loadRole } = useStore()

  const rawRedirect = searchParams.get('redirect')
  const redirectUrl = rawRedirect?.startsWith('/') ? rawRedirect : null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (!email || !password) {
      setError('Please fill in all fields')
      setLoading(false)
      return
    }

    const { data, error: signInError } = await signIn(email, password)

    if (signInError) {
      setError('Invalid email or password.')
      setLoading(false)
      return
    }

    setUser(data.user)
    setSession(data.session)

    // Load role and route to the right dashboard
    const role = await loadRole()
    if (redirectUrl) {
      navigate(redirectUrl)
    } else if (role === 'super_admin') {
      navigate('/app/console')   // platform console
    } else if (role === 'admin') {
      navigate('/app/admin')     // staff console
    } else {
      navigate('/app/dashboard')
    }
    setLoading(false)
  }

  const inputCls = 'w-full px-4 py-3.5 sm:py-3 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-base sm:text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-500/25 focus:border-brand-500 transition-all'

  return (
    <div className="relative min-h-dvh bg-[#f7f9fc] dark:bg-[#0a1730] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      {/* ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-brand-500/15 dark:bg-brand-600/20 blur-[120px] animate-drift" />
        <div className="absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full bg-indigo-400/15 dark:bg-indigo-500/15 blur-[120px] animate-drift" style={{ animationDelay: '-7s' }} />
      </div>

      <div className="relative w-full max-w-5xl">
        <div className="flex justify-between items-center mb-5 sm:mb-8">
          <Logo />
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left: Login Form */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors mb-4 sm:mb-6"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
              </svg>
              Back to Homepage
            </Link>
            <div className="mb-5 sm:mb-7">
              <h1 className="font-display font-bold text-2xl sm:text-4xl text-slate-900 dark:text-white tracking-[-0.02em]">Welcome back</h1>
              <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm sm:text-base">Sign in to pick up right where you left off.</p>
            </div>

            <div className="bg-white/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 backdrop-blur-xl rounded-3xl p-5 sm:p-8 shadow-[0_20px_50px_rgba(13,42,110,.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,.4)]">
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                <div>
                  <label className="block text-[13px] font-medium text-slate-600 dark:text-slate-300 mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputCls}
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-[13px] font-medium text-slate-600 dark:text-slate-300">Password</label>
                    <Link to="/reset-password" className="text-[13px] text-brand-600 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 hover:underline">Forgot password?</Link>
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputCls}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded border-slate-300 dark:border-white/20 text-brand-600 focus:ring-brand-500/30 accent-brand-600 w-4 h-4" />
                    <span className="text-[13px] text-slate-600 dark:text-slate-300">Remember me</span>
                  </label>
                </div>

                {error && (
                  <div className="p-3.5 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-400/30 rounded-xl text-[13px] text-red-600 dark:text-red-400">{error}</div>
                )}

                <Button
                  variant="primary"
                  className="w-full font-semibold !rounded-xl !py-3.5"
                  disabled={loading}
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                      </svg>
                      Signing in…
                    </span>
                  ) : 'Sign In'}
                </Button>
              </form>

              <div className="mt-5 pt-5 sm:mt-6 sm:pt-6 border-t border-slate-100 dark:border-white/10 text-center">
                <p className="text-[13px] text-slate-500 dark:text-slate-400">
                  New to InvoiceChaser?{' '}
                  <Link to={redirectUrl ? `/register?redirect=${encodeURIComponent(redirectUrl)}` : '/register'} className="font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 hover:underline">
                    Create a free account
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Right: Brand panel */}
          <aside className="hidden md:block">
            <div className="relative h-[440px] rounded-3xl overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 p-8 text-white flex flex-col justify-between shadow-[0_24px_60px_rgba(13,42,110,.25)]">
              <div className="absolute inset-0 pointer-events-none opacity-[.15]"
                style={{
                  backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />
              <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-white/10 blur-2xl" />
              <div className="relative">
                <h2 className="font-display text-2xl font-bold mb-3">Get paid on time, every time</h2>
                <p className="text-[#b9cdf5] text-sm leading-relaxed mb-7">Automated reminders, smart invoicing, and real-time tracking — the dashboard your clients never see but always feel.</p>
                <ul className="space-y-3 text-sm text-[#dbe6ff]">
                  {[
                    '14 days of full access — no card required',
                    'Reminders that actually get responses',
                    'Stripe, Paynow & EcoCash built in',
                  ].map(f => (
                    <li key={f} className="flex items-center gap-2.5">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-brand-300 flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative flex gap-5 text-[13px]">
                <Link to="/demo" className="text-[#b9cdf5] hover:text-white underline underline-offset-2 transition-colors">Try the live demo</Link>
                <Link to="/" className="text-[#b9cdf5] hover:text-white underline underline-offset-2 transition-colors">Back to site</Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
