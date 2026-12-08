// ─────────────────────────────────────────────────────────────────────────────
// Simulated console data for demo admin / super_admin sessions (no backend).
// Consumed by AdminPage when isDemoActive().
// ─────────────────────────────────────────────────────────────────────────────

const now = Date.now()
const day = 86_400_000
const ts = (offsetDays) => new Date(now + offsetDays * day).toISOString()

export const DEMO_ADMIN = {
  metrics: {
    totalUsers: 148,
    newUsersToday: 3,
    newUsersThisWeek: 17,
    totalRevenue: 12_940.50,
    revenueThisMonth: 2_318.00,
    mrr: 1_127,
    arr: 13_524,
    activeSubs: 47,
    trialSubs: 12,
    cancelledSubs: 6,
    planBreakdown: { free: 76, starter: 28, professional: 31, business: 11, lifetime: 2 },
  },

  users: [
    { id: 'u1', email: 'munyah@invoicechaser.app', full_name: 'Munyah G', plan: 'lifetime', role: 'super_admin', is_protected: true, created_at: ts(-210) },
    { id: 'u2', email: 'ops@invoicechaser.app', full_name: 'Operations Lead', plan: 'business', role: 'admin', is_protected: false, created_at: ts(-120) },
    { id: 'u3', email: 'tendai@hararetraders.co.zw', full_name: 'Tendai Moyo', plan: 'professional', role: 'user', is_protected: false, created_at: ts(-40) },
    { id: 'u4', email: 'accounts@bulawayo-retail.co.zw', full_name: 'Rutendo Chikafu', plan: 'starter', role: 'user', is_protected: false, created_at: ts(-35) },
    { id: 'u5', email: 'farai@greencity.org', full_name: 'Farai Ncube', plan: 'free', role: 'user', is_protected: false, created_at: ts(-30) },
    { id: 'u6', email: 'chipo@kudusupplies.co.zw', full_name: 'Chipo Dube', plan: 'business', role: 'user', is_protected: false, created_at: ts(-22) },
    { id: 'u7', email: 'billing@simbalogistics.co.zw', full_name: 'Simba Logistics', plan: 'professional', role: 'user', is_protected: false, created_at: ts(-15) },
    { id: 'u8', email: 'nyasha@craftworks.co.zw', full_name: 'Nyasha Zhou', plan: 'free', role: 'user', is_protected: false, created_at: ts(-2) },
  ],

  subs: [
    { id: 's1', user_id: 'u3', plan: 'professional', status: 'active', created_at: ts(-38) },
    { id: 's2', user_id: 'u4', plan: 'starter', status: 'active', created_at: ts(-34) },
    { id: 's3', user_id: 'u6', plan: 'business', status: 'active', created_at: ts(-20) },
    { id: 's4', user_id: 'u7', plan: 'professional', status: 'trial', created_at: ts(-5) },
    { id: 's5', user_id: 'u5', plan: 'starter', status: 'cancelled', created_at: ts(-28) },
  ],

  staff: [
    { id: 'u1', email: 'munyah@invoicechaser.app', full_name: 'Munyah G', role: 'super_admin', is_protected: true, created_at: ts(-210) },
    { id: 'u2', email: 'ops@invoicechaser.app', full_name: 'Operations Lead', role: 'admin', is_protected: false, created_at: ts(-120) },
  ],

  apiKeys: [
    { id: 'k1', user_id: 'u3', name: 'Production Key', publishable_key: 'ic_pk_live_9f2Kx', secret_key_prefix: 'ic_sk_••••', status: 'active', total_requests: 18_420, total_charged: 24.60, last_used_at: ts(0), created_at: ts(-30) },
    { id: 'k2', user_id: 'u6', name: 'Staging Key', publishable_key: 'ic_pk_test_m41Ab', secret_key_prefix: 'ic_sk_••••', status: 'active', total_requests: 1_203, total_charged: 3.10, last_used_at: ts(-1), created_at: ts(-12) },
    { id: 'k3', user_id: 'u4', name: 'Legacy Key', publishable_key: 'ic_pk_live_77zzQ', secret_key_prefix: 'ic_sk_••••', status: 'revoked', total_requests: 52_010, total_charged: 61.25, last_used_at: ts(-45), created_at: ts(-90) },
  ],

  pricing: [
    { plan_key: 'free',         name: 'Free',         amount_cents: 0,     interval: 'month', active: true,  display_order: 1 },
    { plan_key: 'starter',      name: 'Starter',      amount_cents: 900,   interval: 'month', active: true,  display_order: 2 },
    { plan_key: 'professional', name: 'Professional', amount_cents: 1900,  interval: 'month', active: true,  display_order: 3 },
    { plan_key: 'business',     name: 'Business',     amount_cents: 4900,  interval: 'month', active: true,  display_order: 4 },
    { plan_key: 'lifetime',     name: 'Lifetime',     amount_cents: 19900, interval: 'once',  active: true,  display_order: 5 },
    { plan_key: 'enterprise',   name: 'Enterprise',   amount_cents: 19900, interval: 'month', active: false, display_order: 6 },
  ],

  demoRequests: [
    { id: 'dr1', email: 'prospect@newco.example', full_name: 'Prospect User', company_name: 'NewCo Ltd', business_type: 'Retail', company_size: '11-50', interests: ['Invoicing', 'Reminders'], message: 'Evaluating for our finance team.', status: 'pending', created_at: ts(-1) },
    { id: 'dr2', email: 'cto@buildfast.example', full_name: 'CTO Buildfast', company_name: 'Buildfast', business_type: 'Construction', company_size: '51-200', interests: ['BOQ', 'API Access'], message: '', status: 'pending', created_at: ts(-3) },
    { id: 'dr3', email: 'old@requester.example', full_name: 'Old Requester', company_name: 'Requester Co', business_type: 'Services', company_size: '1-10', interests: ['Invoicing'], message: '', status: 'approved', created_at: ts(-9), approved_at: ts(-8) },
  ],
}
