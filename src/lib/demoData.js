// ─────────────────────────────────────────────────────────────────────────────
// TEMPORARY — seeded demo dataset for client-side demo mode (no backend).
// REMOVE together with DemoUsersPage before production.
// TODO(remove-demo-users): delete src/lib/demoData.js
// ─────────────────────────────────────────────────────────────────────────────

const now = Date.now()
const day = 86_400_000
const iso = (offsetDays, hour = 9) => new Date(now + offsetDays * day).toISOString().slice(0, 10)
const ts = (offsetDays, hour = 9) => {
  const d = new Date(now + offsetDays * day)
  d.setHours(hour, 0, 0, 0)
  return d.toISOString()
}

export const DEMO_DATA = {
  profile: {
    id: 'demo-user',
    full_name: 'Demo User',
    email: 'demo@invoicechaser.app',
    company_name: 'Demo Traders (Pvt) Ltd',
    role: 'user',
    plan: 'professional',
    default_currency: 'USD',
    created_at: ts(-45),
  },

  customers: [
    { id: 'c1', name: 'Tendai Moyo', email: 'tendai@hararetraders.co.zw', company: 'Harare Traders', phone: '+263 77 123 4567', created_at: ts(-40) },
    { id: 'c2', name: 'Rutendo Chikafu', email: 'accounts@bulawayo-retail.co.zw', company: 'Bulawayo Retail', phone: '+263 71 987 6543', created_at: ts(-35) },
    { id: 'c3', name: 'Farai Ncube', email: 'farai@greencity.org', company: 'GreenCity Gardens', phone: '+263 73 555 0198', created_at: ts(-30) },
    { id: 'c4', name: 'Chipo Dube', email: 'chipo@kudusupplies.co.zw', company: 'Kudu Supplies', phone: '+263 77 234 8890', created_at: ts(-22) },
    { id: 'c5', name: 'Simba Logistics', email: 'billing@simbalogistics.co.zw', company: 'Simba Logistics', phone: '+263 242 700 112', created_at: ts(-15) },
    { id: 'c6', name: 'Nyasha Zhou', email: 'nyasha@craftworks.co.zw', company: 'CraftWorks Studio', phone: '+263 78 345 2211', created_at: ts(-8) },
  ],

  invoices: [
    { id: 'i1', invoice_number: 'INV-2026-0142', customer_name: 'Tendai Moyo', customer_email: 'tendai@hararetraders.co.zw', amount: 1240.00, currency: 'USD', status: 'paid', due_date: iso(-12), description: 'Website redesign — milestone 2', notes: 'Paid via EcoCash', created_at: ts(-30) },
    { id: 'i2', invoice_number: 'INV-2026-0158', customer_name: 'Rutendo Chikafu', customer_email: 'accounts@bulawayo-retail.co.zw', company: 'Bulawayo Retail', amount: 860.50, currency: 'USD', status: 'paid', due_date: iso(-5), description: 'Quarterly hosting & maintenance', notes: '', created_at: ts(-26) },
    { id: 'i3', invoice_number: 'INV-2026-0171', customer_name: 'Farai Ncube', customer_email: 'farai@greencity.org', amount: 2150.00, currency: 'USD', status: 'sent', due_date: iso(4), description: 'Greenhouse irrigation system install', notes: '50% deposit received', created_at: ts(-9) },
    { id: 'i4', invoice_number: 'INV-2026-0178', customer_name: 'Chipo Dube', customer_email: 'chipo@kudusupplies.co.zw', amount: 467.25, currency: 'USD', status: 'sent', due_date: iso(9), description: 'POS hardware supply — 12 units', notes: '', created_at: ts(-6) },
    { id: 'i5', invoice_number: 'INV-2026-0183', customer_name: 'Simba Logistics', customer_email: 'billing@simbalogistics.co.zw', amount: 3200.00, currency: 'USD', status: 'overdue', due_date: iso(-6), description: 'Fleet branding & signage', notes: 'Reminder sent 3 days ago', created_at: ts(-37) },
    { id: 'i6', invoice_number: 'INV-2026-0189', customer_name: 'Nyasha Zhou', customer_email: 'nyasha@craftworks.co.zw', amount: 189.99, currency: 'USD', status: 'overdue', due_date: iso(-2), description: 'Brand identity package', notes: 'Second reminder scheduled tomorrow', created_at: ts(-20) },
    { id: 'i7', invoice_number: 'INV-2026-0194', customer_name: 'Tendai Moyo', customer_email: 'tendai@hararetraders.co.zw', amount: 540.00, currency: 'USD', status: 'draft', due_date: iso(14), description: 'E-commerce plugin customization', notes: '', created_at: ts(-2) },
    { id: 'i8', invoice_number: 'INV-2026-0196', customer_name: 'Rutendo Chikafu', customer_email: 'accounts@bulawayo-retail.co.zw', amount: 975.75, currency: 'ZWG', status: 'sent', due_date: iso(6), description: 'Solar backup installation — phase 1', notes: 'Paynow enabled', created_at: ts(-4) },
  ],

  reminders: [
    {
      id: 'r1', type: 'payment_reminder', status: 'sent', scheduled_at: ts(-3, 9), sent_at: ts(-3, 9),
      invoice_id: 'i5',
      invoices: { invoice_number: 'INV-2026-0183', customer_name: 'Simba Logistics', customer_email: 'billing@simbalogistics.co.zw', amount: 3200.00, due_date: iso(-6) },
    },
    {
      id: 'r2', type: 'payment_reminder', status: 'scheduled', scheduled_at: ts(1, 9), sent_at: null,
      invoice_id: 'i6',
      invoices: { invoice_number: 'INV-2026-0189', customer_name: 'Nyasha Zhou', customer_email: 'nyasha@craftworks.co.zw', amount: 189.99, due_date: iso(-2) },
    },
    {
      id: 'r3', type: 'upcoming_reminder', status: 'scheduled', scheduled_at: ts(4, 9), sent_at: null,
      invoice_id: 'i3',
      invoices: { invoice_number: 'INV-2026-0171', customer_name: 'Farai Ncube', customer_email: 'farai@greencity.org', amount: 2150.00, due_date: iso(4) },
    },
    {
      id: 'r4', type: 'payment_reminder', status: 'sent', scheduled_at: ts(-12, 9), sent_at: ts(-12, 9),
      invoice_id: 'i1',
      invoices: { invoice_number: 'INV-2026-0142', customer_name: 'Tendai Moyo', customer_email: 'tendai@hararetraders.co.zw', amount: 1240.00, due_date: iso(-12) },
    },
    {
      id: 'r5', type: 'upcoming_reminder', status: 'scheduled', scheduled_at: ts(8, 9), sent_at: null,
      invoice_id: 'i4',
      invoices: { invoice_number: 'INV-2026-0178', customer_name: 'Chipo Dube', customer_email: 'chipo@kudusupplies.co.zw', amount: 467.25, due_date: iso(9) },
    },
  ],

  payments: [
    { id: 'p1', invoice_id: 'i1', amount: 1240.00, currency: 'USD', method: 'ecocash', status: 'completed', created_at: ts(-11, 14) },
    { id: 'p2', invoice_id: 'i2', amount: 860.50, currency: 'USD', method: 'stripe', status: 'completed', created_at: ts(-4, 11) },
  ],
}
