// ─────────────────────────────────────────────────────────────────────────────
// In-memory implementation of the src/lib/api.js surface used by the store.
// Simulated actions (CRUD) mutate a sessionStorage-backed dataset so demo
// state survives page refresh but never touches Supabase.
// ─────────────────────────────────────────────────────────────────────────────

import { DEMO_DATA } from './data'
import { getDemoSession, DB_KEY } from './session'

let db = null
function load() {
  if (db) return db
  try {
    const raw = sessionStorage.getItem(DB_KEY)
    if (raw) {
      db = JSON.parse(raw)
      return db
    }
  } catch { /* fall through to seed */ }
  db = JSON.parse(JSON.stringify(DEMO_DATA))
  return db
}

const persist = () => {
  try { sessionStorage.setItem(DB_KEY, JSON.stringify(db)) } catch { /* ignore */ }
}
const delay = () => new Promise((r) => setTimeout(r, 120))
const clone = (v) => JSON.parse(JSON.stringify(v))
const ok = (data) => ({ data: clone(data), error: null })
const notFound = () => ({ data: null, error: { message: 'Not found' } })
const uuid = () => crypto.randomUUID()

// Attach the joined invoice fields getReminders returns from Postgres.
const withInvoice = (r) => {
  const inv = load().invoices.find((i) => i.id === r.invoice_id)
  return {
    ...r,
    invoices: inv
      ? { invoice_number: inv.invoice_number, customer_name: inv.customer_name, customer_email: inv.customer_email, amount: inv.amount, due_date: inv.due_date }
      : null,
  }
}

export const demoApi = {
  // Role/plan comes straight from the demo session — no auth lookup.
  getUserRole: async () => {
    await delay()
    const s = getDemoSession()
    if (!s) return { role: null, plan: 'free' }
    return { role: s.role, plan: s.plan, trialEndsAt: null }
  },

  // Profile
  getProfile: async () => {
    await delay()
    const s = getDemoSession()
    const p = load().profile
    return ok({ ...p, email: s?.email || p.email, full_name: s?.label || p.full_name })
  },

  updateProfile: async (_userId, updates) => {
    await delay()
    db.profile = { ...load().profile, ...updates }
    persist()
    return ok(db.profile)
  },

  // Invoices
  getInvoices: async () => {
    await delay()
    return ok([...load().invoices].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)))
  },

  createInvoice: async (invoice) => {
    await delay()
    const row = { id: uuid(), created_at: new Date().toISOString(), ...invoice }
    load().invoices.unshift(row)
    persist()
    return ok(row)
  },

  updateInvoice: async (id, updates) => {
    await delay()
    const inv = load().invoices.find((i) => i.id === id)
    if (!inv) return notFound()
    Object.assign(inv, updates)
    persist()
    return ok(inv)
  },

  deleteInvoice: async (id) => {
    await delay()
    const d = load()
    d.invoices = d.invoices.filter((i) => i.id !== id)
    d.reminders = d.reminders.filter((r) => r.invoice_id !== id)
    persist()
    return { error: null }
  },

  // Customers
  getCustomers: async () => {
    await delay()
    return ok([...load().customers].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)))
  },

  createCustomer: async (customer) => {
    await delay()
    const row = { id: uuid(), created_at: new Date().toISOString(), ...customer }
    load().customers.unshift(row)
    persist()
    return ok(row)
  },

  updateCustomer: async (id, updates) => {
    await delay()
    const c = load().customers.find((x) => x.id === id)
    if (!c) return notFound()
    Object.assign(c, updates)
    persist()
    return ok(c)
  },

  deleteCustomer: async (id) => {
    await delay()
    const d = load()
    d.customers = d.customers.filter((c) => c.id !== id)
    persist()
    return { error: null }
  },

  // Reminders
  getReminders: async () => {
    await delay()
    const rows = [...load().reminders]
      .sort((a, b) => new Date(b.scheduled_at) - new Date(a.scheduled_at))
      .map(withInvoice)
    return ok(rows)
  },

  createReminder: async (reminder) => {
    await delay()
    const row = withInvoice({ id: uuid(), status: 'pending', sent_at: null, ...reminder })
    load().reminders.push(row)
    persist()
    return ok(row)
  },

  updateReminder: async (id, updates) => {
    await delay()
    const r = load().reminders.find((x) => x.id === id)
    if (!r) return notFound()
    Object.assign(r, updates)
    persist()
    return ok(withInvoice(r))
  },
}
