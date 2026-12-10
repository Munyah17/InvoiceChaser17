import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { signUp, signIn, supabase } from '../lib/supabase'
import { useStore } from '../store/useStore'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import { useTheme } from '../context/ThemeContext'
import { formatDateTime } from '../utils/dateFormat'

const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: '14 days',
    description: 'Try everything, no card needed',
    features: ['14 days of full access', 'All Professional features', 'Upgrade anytime'],
  },
  {
    id: 'starter',
    name: 'Starter',
    price: 4.99,
    period: 'month',
    description: 'For freelancers',
    features: ['100 invoices/month', 'PDF export', 'Customer management'],
    popular: false,
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 11.99,
    period: 'month',
    description: 'For growing businesses',
    features: ['Unlimited invoices', 'BOQ/BOM Engine', 'Priority support'],
    popular: true,
  },
  {
    id: 'business',
    name: 'Business',
    price: 29.99,
    period: 'month',
    description: 'For teams & agencies',
    features: ['5 team users', 'White-label', 'SLA guarantee'],
    popular: false,
  },
  {
    id: 'lifetime',
    name: 'Lifetime',
    price: 89,
    period: 'one-time',
    description: 'Pay once, use forever',
    features: ['All Pro features', 'Lifetime updates', 'Priority support'],
    popular: false,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: null,
    period: 'custom',
    description: 'Tailored for large orgs',
    features: ['Custom SLA', 'Dedicated manager', 'SSO integration'],
    popular: false,
  },
]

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

export default function RegisterPage() {
  const [fullName, setFullName] = useState('')
  const [company, setCompany] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState('')
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { theme, toggleTheme } = useTheme()
  const { setUser, setSession } = useStore()

  const rawRedirect = searchParams.get('redirect')
  const redirectUrl = rawRedirect?.startsWith('/') ? rawRedirect : '/app/dashboard'
  const preselectedPlan = searchParams.get('plan')

  // Pre-select plan from URL
  useEffect(() => {
    if (preselectedPlan && PLANS.find(p => p.id === preselectedPlan)) {
      setSelectedPlan(preselectedPlan)
    }
  }, [preselectedPlan])

  const handlePlanSelect = (planId) => {
    setSelectedPlan(planId)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!selectedPlan) {
      setError('Please select a plan')
      return
    }

    if (!fullName || !company || !email || !password) {
      setError('Please fill in all fields')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)

    try {
      const { data, error: signUpError } = await signUp(email, password, {
        full_name: fullName,
        company_name: company,
        selected_plan: selectedPlan,
      })

      if (signUpError) {
        setError(signUpError.message)
        setLoading(false)
        return
      }

      const { data: signInData, error: signInError } = await signIn(email, password)

      if (signInError) {
        setError('Account created but failed to sign in. Please try logging in.')
        setLoading(false)
        return
      }

      setUser(signInData.user)
      setSession(signInData.session)

      // Handle Enterprise: show request submitted
      if (selectedPlan === 'enterprise') {
        // Save enterprise request to DB (fire and forget)
        try {
          await supabase.from('enterprise_requests').insert({
            user_id: signInData.user.id,
            name: fullName,
            email: email,
            company: company,
            status: 'pending',
          })

          // Notify admin via email
          fetch('/api/send-email', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              to: import.meta.env.VITE_ADMIN_EMAIL || 'admin@invoicechaser.com',
              subject: `New Enterprise Request from ${fullName}`,
              html: `<p><strong>Name:</strong> ${fullName}</p>
                     <p><strong>Email:</strong> ${email}</p>
                     <p><strong>Company:</strong> ${company || 'N/A'}</p>
                     <p>Submitted at: ${formatDateTime(new Date())}</p>`,
              text: `New Enterprise Request from ${fullName}\nEmail: ${email}\nCompany: ${company || 'N/A'}`,
            }),
          }).catch(err => console.error('Admin email failed:', err))
        } catch (e) {
          console.error('Failed to save enterprise request:', e)
        }
        setSubmitted(true)
        setLoading(false)
        return
      }

      // Free plan: go to dashboard
      if (selectedPlan === 'free') {
        navigate('/app/dashboard')
        return
      }

      // Paid plans: redirect to checkout
      navigate(`/checkout?plan=${selectedPlan}`)
    } catch (error) {
      console.error('Registration error:', error)
      setError('Failed to create account. Please try again or contact support.')
      setLoading(false)
    }
  }

  const inputCls = 'w-full px-4 py-3.5 sm:py-3 bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-base sm:text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-500/25 focus:border-brand-500 transition-all'

  // Enterprise request submitted state
  if (submitted) {
    return (
      <div className="relative min-h-dvh bg-[#f7f9fc] dark:bg-[#0a1730] flex items-center justify-center p-4 sm:p-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-brand-500/15 dark:bg-brand-600/20 blur-[120px]" />
          <div className="absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full bg-indigo-400/15 dark:bg-indigo-500/15 blur-[120px]" />
        </div>
        <div className="relative w-full max-w-md text-center">
          <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-400/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg viewBox="0 0 24 24" className="w-10 h-10 stroke-emerald-600 dark:stroke-emerald-400 fill-none stroke-2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-3">
            Request Submitted
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mb-2">
            Thank you for your interest in our Enterprise plan.
          </p>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Our team will review your request and contact you at <span className="text-slate-900 dark:text-white font-medium">{email}</span> shortly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/app/dashboard">
              <Button variant="primary" className="font-semibold !rounded-xl px-6">Go to Dashboard</Button>
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-brand-700 dark:hover:text-brand-300 transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
              </svg>
              Back to Homepage
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative min-h-dvh bg-[#f7f9fc] dark:bg-[#0a1730] py-8 sm:py-12 px-4 overflow-hidden">
      {/* ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-brand-500/15 dark:bg-brand-600/20 blur-[120px] animate-drift" />
        <div className="absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full bg-indigo-400/15 dark:bg-indigo-500/15 blur-[120px] animate-drift" style={{ animationDelay: '-7s' }} />
      </div>

      <div className="relative max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8">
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

        <Reveal className="text-center mb-7 sm:mb-10">
          <h1 className="font-display font-bold text-2xl sm:text-4xl text-slate-900 dark:text-white tracking-[-0.02em] mb-3">Create your account</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">Pick a plan, fill in your details, and start your 14 days of full access.</p>
        </Reveal>

        {/* Plan Selection */}
        <Reveal delay={80} className="mb-6 sm:mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-3.5">
            {PLANS.map((plan) => {
              const active = selectedPlan === plan.id
              return (
                <button
                  key={plan.id}
                  onClick={() => handlePlanSelect(plan.id)}
                  className={`relative text-left p-4 sm:p-5 rounded-2xl border-2 transition-all duration-200 sm:min-h-[132px] flex flex-col ${
                    active
                      ? 'border-brand-600 bg-brand-50 dark:bg-brand-500/10 shadow-[0_8px_24px_rgba(29,91,240,.15)] dark:shadow-[0_8px_24px_rgba(29,91,240,.25)]'
                      : 'border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-white/[0.04] backdrop-blur hover:border-brand-400 dark:hover:border-brand-400/50'
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-2.5 left-3 bg-gradient-to-r from-brand-700 to-brand-500 text-white text-[9.5px] font-bold px-2.5 py-0.5 rounded-full tracking-wide uppercase">
                      Popular
                    </span>
                  )}
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`font-semibold text-sm ${active ? 'text-brand-800 dark:text-brand-200' : 'text-slate-900 dark:text-white'}`}>{plan.name}</span>
                    {active && (
                      <span className="w-5 h-5 rounded-full bg-brand-600 text-white grid place-items-center flex-shrink-0">
                        <svg viewBox="0 0 24 24" className="w-3 h-3 stroke-white fill-none stroke-[3]"><polyline points="20 6 9 17 4 12"/></svg>
                      </span>
                    )}
                  </div>
                  <div className="mb-1.5">
                    {plan.price !== null ? (
                      <span className={`font-display font-bold text-xl ${active ? 'text-brand-800 dark:text-brand-200' : 'text-slate-900 dark:text-white'}`}>
                        ${plan.price}<span className="text-[11px] font-normal text-slate-400 dark:text-slate-500">/{plan.period}</span>
                      </span>
                    ) : (
                      <span className="font-display font-bold text-xl text-slate-900 dark:text-white">Custom</span>
                    )}
                  </div>
                  <p className="text-[11.5px] text-slate-500 dark:text-slate-400 mt-auto">{plan.description}</p>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Account Form */}
        <Reveal delay={160}>
          <div className="bg-white/80 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 backdrop-blur-xl rounded-3xl p-5 sm:p-10 shadow-[0_20px_50px_rgba(13,42,110,.08)] dark:shadow-[0_20px_50px_rgba(0,0,0,.4)] max-w-xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-medium text-slate-600 dark:text-slate-300 mb-2">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-slate-600 dark:text-slate-300 mb-2">Company Name</label>
                  <input
                    type="text"
                    placeholder="Acme Inc"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className={inputCls}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-slate-600 dark:text-slate-300 mb-2">Email Address</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputCls}
                />
              </div>

              <div>
                <label className="block text-[13px] font-medium text-slate-600 dark:text-slate-300 mb-2">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputCls}
                />
                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1.5">Must be at least 6 characters</p>
              </div>

              {error && (
                <div className="p-3.5 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-400/30 rounded-xl text-[13px] text-red-600 dark:text-red-400">
                  {error}
                </div>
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
                    Creating account...
                  </span>
                ) : selectedPlan === 'enterprise' ? (
                  'Submit Request'
                ) : selectedPlan && ['starter','professional','business','lifetime'].includes(selectedPlan) ? (
                  'Create Account & Proceed to Checkout'
                ) : (
                  'Create Account'
                )}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t border-slate-100 dark:border-white/10">
              <p className="text-center text-[13px] text-slate-500 dark:text-slate-400">
                Already have an account?{' '}
                <Link to="/login" className="font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-300 hover:underline">
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-white/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-brand-400 dark:hover:border-brand-400/50 transition-all"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
              <line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>
            </svg>
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  )
}
