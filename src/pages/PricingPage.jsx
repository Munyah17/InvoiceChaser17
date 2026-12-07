import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useStore } from '../store/useStore'
import Button from '../components/Button'
import Reveal from '../components/Reveal'
import { useTheme } from '../context/ThemeContext'
import { getPlanPrices } from '../lib/pricing'

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 4.99,
    currency: 'USD',
    period: 'month',
    features: [
      '20 invoices/month',
      'Email reminders',
      'PDF export',
      'Basic analytics',
      'Customer management',
      '5 BOQ/week',
    ],
    popular: false,
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 11.99,
    currency: 'USD',
    period: 'month',
    features: [
      'Unlimited invoices',
      'Full automation',
      'BOQ/BOM Engine',
      'API access',
      'Advanced analytics',
      'Priority support',
    ],
    popular: true,
  },
  {
    id: 'business',
    name: 'Business',
    price: 29.99,
    currency: 'USD',
    period: 'month',
    features: [
      'Multi-user access (5 users)',
      'White-label invoices',
      'Team collaboration',
      'Custom branding',
      'Priority support',
      'SLA guarantee',
    ],
    popular: false,
  },
]

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-brand-500 dark:stroke-brand-400 fill-none stroke-2 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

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

export default function PricingPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { user } = useStore()
  const { theme, toggleTheme } = useTheme()

  // Live prices from app_pricing (super-admin editable), keyed by plan id.
  const [priceMap, setPriceMap] = useState({})
  useEffect(() => {
    getPlanPrices().then(list => {
      const m = {}
      list.forEach(p => { m[p.plan_key] = Number(p.amount_cents) / 100 })
      setPriceMap(m)
    })
  }, [])
  const priceOf = (id, fallback) => (priceMap[id] != null ? priceMap[id] : fallback)

  // Check if a plan is pre-selected from URL
  const preselectedPlan = searchParams.get('plan')

  const handleGetStarted = (planId) => {
    if (!user) {
      // Redirect to register with plan pre-selected, then checkout
      navigate(`/register?redirect=/checkout?plan=${planId}`)
      return
    }
    // Redirect to checkout page
    navigate(`/checkout?plan=${planId}`)
  }

  return (
    <div className="relative min-h-screen bg-[#f7f9fc] dark:bg-[#060a13] py-12 px-4 sm:px-6 overflow-hidden">
      {/* ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[560px] h-[560px] rounded-full bg-brand-500/15 dark:bg-brand-600/20 blur-[130px] animate-drift" />
        <div className="absolute top-40 -right-52 w-[620px] h-[620px] rounded-full bg-indigo-400/15 dark:bg-indigo-500/15 blur-[140px] animate-drift" style={{ animationDelay: '-6s' }} />
      </div>

      <div className="relative max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <Logo />
          <div className="flex items-center gap-3">
            <Link to="/" className="hidden sm:inline-flex text-[13px] font-medium text-slate-500 dark:text-slate-400 hover:text-brand-700 dark:hover:text-brand-300 px-3 py-2 rounded-lg hover:bg-brand-50 dark:hover:bg-white/5 transition-colors">
              Back to site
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
        </div>

        <Reveal className="text-center mb-14 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[.1em] uppercase text-brand-600 dark:text-brand-300 bg-brand-50 dark:bg-brand-500/10 border border-brand-100 dark:border-brand-400/20 px-3.5 py-1.5 rounded-full mb-5">
            Pricing
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-slate-900 dark:text-white tracking-[-0.02em] mb-4">
            Choose your plan
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-base">
            Start automating your invoice chasing today. Every account gets 30 days of full access — no credit card required.
          </p>
        </Reveal>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto items-stretch">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 100} className="h-full">
              <div
                className={`relative h-full bg-white/85 dark:bg-white/[0.04] backdrop-blur p-7 sm:p-8 rounded-3xl border flex flex-col transition-all duration-300 ${
                  plan.popular
                    ? 'border-brand-500/60 dark:border-brand-400/40 shadow-[0_20px_50px_rgba(13,42,110,.2)] md:-translate-y-2'
                    : 'border-slate-200/80 dark:border-white/10 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(13,42,110,.1)] dark:hover:shadow-[0_20px_44px_rgba(0,0,0,.4)]'
                }`}
              >
                {plan.popular ? (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-700 to-brand-500 text-white px-4 py-1.5 rounded-full text-[10px] font-bold tracking-[.08em] uppercase whitespace-nowrap shadow-md">
                    Most Popular
                  </div>
                ) : null}

                {plan.popular && (
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-brand-500/[0.07] to-transparent pointer-events-none" />
                )}

                <div className="relative">
                  <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white tracking-tight mb-2">
                    {plan.name}
                  </h3>
                  <div className="mb-7">
                    <span className="font-display font-extrabold text-[2.6rem] leading-none text-slate-900 dark:text-white">
                      ${priceOf(plan.id, plan.price)}
                    </span>
                    <span className="text-slate-400 dark:text-slate-500">/{plan.period}</span>
                  </div>

                  <ul className="space-y-3 mb-9 flex-1">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckIcon />
                        <span className="text-slate-600 dark:text-slate-300 text-[13.5px]">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={plan.popular ? 'primary' : 'default'}
                    className="w-full font-semibold !rounded-xl"
                    onClick={() => handleGetStarted(plan.id)}
                  >
                    {user ? 'Upgrade Plan' : 'Get Started'}
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Enterprise + Lifetime */}
        <div className="max-w-5xl mx-auto mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Enterprise */}
            <Reveal>
              <div className="relative h-full rounded-3xl bg-gradient-to-br from-brand-800 via-brand-700 to-brand-600 p-8 text-white flex flex-col justify-between shadow-[0_20px_44px_rgba(13,42,110,.25)] overflow-hidden">
                <div className="absolute inset-0 pointer-events-none"
                  style={{ backgroundImage: 'radial-gradient(circle at 85% 15%, rgba(255,255,255,.18), transparent 45%)' }} />
                <div className="relative">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white/15 border border-white/20 text-white rounded-full text-[10.5px] font-bold tracking-[.08em] uppercase mb-5">
                    <span className="w-1.5 h-1.5 bg-emerald-300 rounded-full animate-pulse"></span>
                    Custom Solution
                  </div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl mb-3 tracking-[-0.02em]">
                    Enterprise
                  </h2>
                  <p className="text-brand-100/90 text-sm leading-relaxed mb-5">
                    Tailored solutions for large organizations — dedicated support, custom SLAs, and on-premise deployment options.
                  </p>
                  <ul className="text-sm text-white space-y-2">
                    {['Dedicated account manager','Custom SLA & branding','On-premise & SSO options'].map(f => (
                      <li key={f} className="flex items-center gap-2.5">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-brand-200 fill-none stroke-2 flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7 relative">
                  <div className="text-brand-100/80 text-sm mb-4">Custom pricing based on your needs</div>
                  <Button
                    variant="default"
                    size="lg"
                    className="bg-white/10 border-white/25 text-white hover:bg-white/20 font-semibold !rounded-xl backdrop-blur"
                    onClick={() => handleGetStarted('enterprise')}
                  >
                    Contact Sales
                  </Button>
                </div>
              </div>
            </Reveal>

            {/* Lifetime */}
            <Reveal delay={120}>
              <div className="relative h-full bg-white/85 dark:bg-white/[0.04] backdrop-blur rounded-3xl p-8 border-2 border-brand-500/50 dark:border-brand-400/40 flex flex-col justify-between shadow-[0_20px_44px_rgba(13,42,110,.12)] dark:shadow-[0_20px_44px_rgba(0,0,0,.35)]">
                <div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-brand-50 dark:bg-brand-500/15 text-brand-700 dark:text-brand-300 rounded-full text-[10.5px] font-bold tracking-[.08em] uppercase mb-5">
                    <span className="w-1.5 h-1.5 bg-brand-600 dark:bg-brand-400 rounded-full animate-pulse"></span>
                    Once-off Payment
                  </div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mb-3 tracking-[-0.02em]">
                    Lifetime Access
                  </h2>
                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-5">
                    Pay once, use forever. No monthly fees, no subscriptions.
                  </p>
                  <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-2">
                    {['All Professional features included','Free lifetime updates','Priority support forever'].map(f => (
                      <li key={f} className="flex items-center gap-2.5">
                        <CheckIcon />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-7">
                  <div className="font-display font-extrabold text-5xl text-slate-900 dark:text-white mb-1">${priceOf('lifetime', 89)}<span className="text-lg text-slate-400 dark:text-slate-500 font-normal"> once</span></div>
                  <div className="text-slate-500 dark:text-slate-400 text-sm mb-5">Best value for serious businesses</div>
                  <Button
                    variant="primary"
                    size="lg"
                    className="font-semibold w-full sm:w-auto !rounded-xl"
                    onClick={() => handleGetStarted('lifetime')}
                  >
                    {user ? 'Upgrade to Lifetime' : 'Get Lifetime Access'}
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={200} className="text-center mt-12">
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            All plans include 30 days of full access. Upgrade anytime — cancel anytime.
          </p>
        </Reveal>
      </div>
    </div>
  )
}
