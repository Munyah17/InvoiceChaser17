import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useStore } from '../store/useStore'
import Button from '../components/Button'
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
  <svg viewBox="0 0 24 24" className="w-5 h-5 text-brand-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

export default function PricingPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { user } = useStore()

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
    <div className="min-h-screen bg-[#f8fafc] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-block text-[11px] font-bold tracking-[.09em] uppercase text-brand-600 bg-brand-100 px-3 py-1 rounded-full mb-4">Pricing</span>
          <h1 className="font-display font-extrabold text-4xl text-slate-900 tracking-tight mb-4">
            Choose Your Plan
          </h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">
            Start automating your invoice chasing today. All plans include a 14-day free trial.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white p-8 rounded-[18px] border-2 flex flex-col transition-all ${
                plan.popular
                  ? 'border-brand-600 shadow-[0_18px_44px_rgba(13,42,110,.18)] md:-translate-y-2'
                  : 'border-[#e6ebf2] hover:shadow-[0_18px_44px_rgba(13,42,110,.12)]'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-700 to-brand-600 text-white px-4 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase whitespace-nowrap">
                  Most Popular
                </div>
              )}

              <h3 className="font-display font-bold text-2xl text-slate-900 tracking-tight mb-2">
                {plan.name}
              </h3>
              <div className="mb-6">
                <span className="font-display font-extrabold text-4xl text-slate-900">
                  ${priceOf(plan.id, plan.price)}
                </span>
                <span className="text-slate-400">/{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckIcon />
                    <span className="text-slate-600 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? 'primary' : 'default'}
                className="w-full font-semibold"
                onClick={() => handleGetStarted(plan.id)}
              >
                {user ? 'Upgrade Plan' : 'Get Started'}
              </Button>
            </div>
          ))}
        </div>

        {/* Enterprise + Lifetime Section */}
        <div className="max-w-6xl mx-auto mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Enterprise */}
            <div className="bg-gradient-to-br from-brand-800 via-brand-700 to-brand-600 rounded-[22px] p-8 text-white flex flex-col justify-between shadow-[0_18px_44px_rgba(13,42,110,.2)] relative overflow-hidden">
              <div className="absolute inset-0 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at 85% 20%, rgba(255,255,255,.16), transparent 45%)' }} />
              <div className="relative">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/15 border border-white/20 text-white rounded-full text-xs font-bold mb-4">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                  Custom Solution
                </div>
                <h2 className="font-display font-extrabold text-3xl lg:text-4xl mb-3 tracking-tight">
                  Enterprise
                </h2>
                <p className="text-[#cfe0ff] mb-4">
                  Tailored solutions for large organizations. Dedicated support, custom SLAs, and on-premise deployment options.
                </p>
                <ul className="text-sm text-white space-y-2">
                  {['Dedicated account manager','Custom SLA & branding','On-premise & SSO options'].map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-white fill-none stroke-2 flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 text-left relative">
                <div className="text-[#b9cdf5] mb-4">Custom pricing based on your needs</div>
                <Button
                  variant="default"
                  size="lg"
                  className="bg-white text-brand-800 border-transparent hover:bg-white/95 font-semibold"
                  onClick={() => handleGetStarted('enterprise')}
                >
                  Contact Sales
                </Button>
              </div>
            </div>

            {/* Lifetime */}
            <div className="bg-white rounded-[22px] p-8 border-2 border-brand-600 flex flex-col justify-between shadow-[0_18px_44px_rgba(13,42,110,.12)]">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-100 text-brand-700 rounded-full text-xs font-bold mb-4">
                  <span className="w-2 h-2 bg-brand-600 rounded-full animate-pulse"></span>
                  Limited Time Offer
                </div>
                <h2 className="font-display font-extrabold text-3xl lg:text-4xl text-slate-900 mb-3 tracking-tight">
                  Lifetime Access
                </h2>
                <p className="text-slate-500 mb-4">
                  Pay once, use forever. No monthly fees, no subscriptions.
                </p>
                <ul className="text-sm text-slate-600 space-y-2">
                  {['All Professional features included','Free lifetime updates','Priority support forever'].map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckIcon />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 text-left">
                <div className="font-display font-extrabold text-5xl lg:text-6xl text-slate-900 mb-1">${priceOf('lifetime', 89)}<span className="text-xl text-slate-400 font-normal">once</span></div>
                <div className="text-slate-500 mb-4">Best value for serious businesses</div>
                <Button
                  variant="primary"
                  size="lg"
                  className="font-semibold"
                  onClick={() => handleGetStarted('lifetime')}
                >
                  {user ? 'Upgrade to Lifetime' : 'Get Lifetime Access'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-500 text-sm">
            All plans include a 14-day free trial. Cancel anytime. No questions asked.
          </p>
        </div>
      </div>
    </div>
  )
}
