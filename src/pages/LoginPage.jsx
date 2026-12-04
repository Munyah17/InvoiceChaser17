import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { signIn } from '../lib/supabase'
import { useStore } from '../store/useStore'
import Button from '../components/Button'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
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

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6">
      <div className="w-full max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left: Login Form */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand-700 transition-colors mb-6"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
              </svg>
              Back to Homepage
            </Link>
            <div className="mb-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-400 flex items-center justify-center mb-4 shadow-[0_8px_20px_rgba(29,91,240,.3)]">
                <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <h1 className="font-display font-bold text-3xl text-slate-900">Sign in to InvoiceChaser</h1>
              <p className="text-slate-500 mt-1">Enter your credentials to access the dashboard</p>
            </div>

            <div className="bg-white border border-[#e6ebf2] rounded-[18px] p-8 shadow-[0_6px_20px_rgba(15,23,42,.08)]">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-[#e6ebf2] rounded-[10px] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-slate-600">Password</label>
                    <Link to="/reset-password" className="text-sm text-brand-600 hover:text-brand-800 hover:underline">Forgot your password?</Link>
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-[#e6ebf2] rounded-[10px] text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="inline-flex items-center gap-2">
                    <input type="checkbox" className="rounded border-[#e6ebf2] text-brand-600 focus:ring-brand-500/30 accent-brand-600" />
                    <span className="text-sm text-slate-600">Remember me</span>
                  </label>
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-[10px] text-sm text-red-600">{error}</div>
                )}

                <Button
                  variant="primary"
                  className="w-full font-semibold text-base py-3"
                  disabled={loading}
                >
                  {loading ? 'Signing in…' : 'Sign In'}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-slate-500">Don't have an account? <Link to={`/register${redirectUrl !== '/app/dashboard' ? `?redirect=${encodeURIComponent(redirectUrl)}` : ''}`} className="font-medium text-brand-600 hover:text-brand-800 hover:underline">Create account</Link></p>
              </div>
            </div>
          </div>

          {/* Right: Info Panel (Laravel-style) */}
          <aside className="hidden md:block">
            <div className="h-full rounded-[18px] overflow-hidden shadow-[0_18px_44px_rgba(13,42,110,.14)]">
              <div className="h-full bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 p-8 text-white flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-2xl font-bold mb-2">Welcome to InvoiceChaser</h2>
                  <p className="text-[#b9cdf5] mb-6">A familiar dashboard experience. Manage invoices, reminders, and payments from one place.</p>
                  <ul className="space-y-3 text-sm text-[#dbe6ff]">
                    <li>• Quick access to invoices and customers</li>
                    <li>• Automated reminders and payment tracking</li>
                    <li>• Secure payments via Stripe and local gateways</li>
                  </ul>
                </div>
                <div className="mt-6 text-sm text-[#b9cdf5]">
                  <div className="mb-2">Need help?</div>
                  <div className="flex flex-col gap-2">
                    <a href="/support" className="underline hover:text-white transition-colors">Contact support</a>
                    <a href="/docs" className="underline hover:text-white transition-colors">Documentation</a>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
