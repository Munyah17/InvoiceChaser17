// Free-trial helpers. Every account gets TRIAL_DAYS of full access on the
// 'free' plan; after trial_ends_at passes, a paid plan is required.

export const TRIAL_DAYS = 14

const PAID_PLANS = ['starter', 'professional', 'business', 'pro', 'lifetime', 'enterprise']

export function isPaidPlan(plan) {
  return PAID_PLANS.includes(plan)
}

// Returns days remaining (rounded up), or null when there is no trial clock.
export function trialDaysLeft(trialEndsAt) {
  if (!trialEndsAt) return null
  const ms = new Date(trialEndsAt).getTime() - Date.now()
  if (Number.isNaN(ms)) return null
  return Math.ceil(ms / 86_400_000)
}

export function isTrialExpired(plan, trialEndsAt) {
  if (isPaidPlan(plan)) return false
  const days = trialDaysLeft(trialEndsAt)
  return days !== null && days <= 0
}
