import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import * as api from '../lib/api'
import { isPaidPlan, trialDaysLeft } from '../utils/trial'
import { isDemoActive, getDemoSession, getDemoData, clearDemoSession } from '../lib/demo'

export const useStore = create(
  persist(
    (set, get) => ({
      user: null,
      session: null,
      userRole: null,
      invoices: [],
      customers: [],
      reminders: [],
      templates: {
        '3_days_before': {
          subject: 'Payment Reminder: Invoice {{invoice_number}} due in 3 days',
          body: 'Hi {{customer_name}},\n\nThis is a friendly reminder that invoice {{invoice_number}} for {{currency}} {{amount}} is due on {{due_date}}.\n\nPlease ensure payment is arranged to avoid any late fees.\n\nBest regards,\n{{company_name}}'
        },
        'on_due_date': {
          subject: 'Invoice {{invoice_number}} is Due Today',
          body: 'Hi {{customer_name}},\n\nYour invoice {{invoice_number}} for {{currency}} {{amount}} is due today.\n\nPlease process payment at your earliest convenience.\n\nBest regards,\n{{company_name}}'
        },
        '7_days_overdue': {
          subject: 'OVERDUE: Invoice {{invoice_number}} — Payment Required',
          body: 'Hi {{customer_name}},\n\nYour invoice {{invoice_number}} for {{currency}} {{amount}} is now 7 days overdue (due: {{due_date}}).\n\nPlease settle this invoice immediately.\n\nBest regards,\n{{company_name}}'
        },
        '14_days_overdue': {
          subject: 'FINAL NOTICE: Invoice {{invoice_number}} — Immediate Action Required',
          body: 'Hi {{customer_name}},\n\nThis is a final notice regarding invoice {{invoice_number}} for {{currency}} {{amount}}, now 14 days overdue.\n\nImmediate payment is required. Please contact us urgently.\n\nBest regards,\n{{company_name}}'
        }
      },
      settings: {
        full_name: '',
        company_name: '',
        email: '',
        default_currency: 'USD',
      },
      userPlan: 'free',
      trialEndsAt: null,
      boqGenerations: { count: 0, weekStart: null },
      invoiceGenerations: { count: 0, weekStart: null },
      bomGenerations: { count: 0, weekStart: null },
      loading: false,
      // In-memory fetch timestamps — not persisted, reset on page load
      _invoicesTs: 0,
      _customersTs: 0,
      _remindersTs: 0,
      _profileTs: 0,
      
      setUser: (user) => set({ user }),
      setSession: (session) => set({ session }),
      setUserRole: (role) => set({ userRole: role }),
      setInvoices: (invoices) => set({ invoices }),
      setCustomers: (customers) => set({ customers }),
      setReminders: (reminders) => set({ reminders }),
      setTemplates: (templates) => set({ templates }),
      setSettings: (settings) => set({ settings }),
      setLoading: (loading) => set({ loading }),
      setUserPlan: (plan) => set({ userPlan: plan }),
      setTrialEndsAt: (trialEndsAt) => set({ trialEndsAt }),
      
      // While the free trial is active, users get full Professional-level
      // access so they experience the real product before the paywall.
      effectivePlan: () => {
        const state = get()
        if (state.userRole === 'super_admin') return 'enterprise'
        if (!isPaidPlan(state.userPlan) && (trialDaysLeft(state.trialEndsAt) ?? 0) > 0) {
          return 'professional'
        }
        return state.userPlan || 'free'
      },

      canGenerateBOQ: () => {
        const state = get()
        if (state.userRole === 'super_admin') return true
        const plan = state.effectivePlan()
        const limits = { free: 1, starter: 5, professional: Infinity, business: Infinity, lifetime: Infinity, enterprise: Infinity }
        const limit = limits[plan] || 1

        if (limit === Infinity) return true
        
        const now = new Date()
        const weekStart = new Date(now.setDate(now.getDate() - now.getDay())).toDateString()
        
        if (state.boqGenerations.weekStart !== weekStart) {
          set({ boqGenerations: { count: 0, weekStart } })
          return true
        }
        
        return state.boqGenerations.count < limit
      },
      
      incrementBOQGeneration: () => {
        const state = get()
        const now = new Date()
        const weekStart = new Date(now.setDate(now.getDate() - now.getDay())).toDateString()
        
        if (state.boqGenerations.weekStart !== weekStart) {
          set({ boqGenerations: { count: 1, weekStart } })
        } else {
          set({ boqGenerations: { count: state.boqGenerations.count + 1, weekStart } })
        }
      },
      
      canGenerateInvoice: () => {
        const state = get()
        if (state.userRole === 'super_admin') return true
        const plan = state.effectivePlan()
        const limits = { free: 1, starter: Infinity, professional: Infinity, business: Infinity, lifetime: Infinity, enterprise: Infinity }
        const limit = limits[plan] || 1

        if (limit === Infinity) return true
        
        const now = new Date()
        const weekStart = new Date(now.setDate(now.getDate() - now.getDay())).toDateString()
        
        if (state.invoiceGenerations.weekStart !== weekStart) {
          set({ invoiceGenerations: { count: 0, weekStart } })
          return true
        }
        
        return state.invoiceGenerations.count < limit
      },
      
      incrementInvoiceGeneration: () => {
        const state = get()
        const now = new Date()
        const weekStart = new Date(now.setDate(now.getDate() - now.getDay())).toDateString()
        
        if (state.invoiceGenerations.weekStart !== weekStart) {
          set({ invoiceGenerations: { count: 1, weekStart } })
        } else {
          set({ invoiceGenerations: { count: state.invoiceGenerations.count + 1, weekStart } })
        }
      },
      
      canGenerateBOM: () => {
        const state = get()
        if (state.userRole === 'super_admin') return true
        const plan = state.effectivePlan()
        const limits = { free: 1, starter: 5, professional: Infinity, business: Infinity, lifetime: Infinity, enterprise: Infinity }
        const limit = limits[plan] || 1

        if (limit === Infinity) return true
        
        const now = new Date()
        const weekStart = new Date(now.setDate(now.getDate() - now.getDay())).toDateString()
        
        if (state.bomGenerations.weekStart !== weekStart) {
          set({ bomGenerations: { count: 0, weekStart } })
          return true
        }
        
        return state.bomGenerations.count < limit
      },
      
      incrementBOMGeneration: () => {
        const state = get()
        const now = new Date()
        const weekStart = new Date(now.setDate(now.getDate() - now.getDay())).toDateString()
        
        if (state.bomGenerations.weekStart !== weekStart) {
          set({ bomGenerations: { count: 1, weekStart } })
        } else {
          set({ bomGenerations: { count: state.bomGenerations.count + 1, weekStart } })
        }
      },
      
      canStore: (docType) => {
        if (get().userRole === 'super_admin') return true
        const plan = get().effectivePlan()
        const perms = {
          free: ['invoices', 'boq', 'bom'],
          starter: ['invoices', 'boq', 'bom'],
          professional: ['invoices', 'boq', 'bom', 'quotations', 'proformas', 'notes'],
          business: ['invoices', 'boq', 'bom', 'quotations', 'proformas', 'notes'],
          lifetime: ['invoices', 'boq', 'bom', 'quotations', 'proformas', 'notes'],
          enterprise: ['invoices', 'boq', 'bom', 'quotations', 'proformas', 'notes'],
        }
        return (perms[plan] || []).includes(docType)
      },
      
      // Load data from Supabase — 2 min in-memory cache prevents re-fetching on navigation
      loadInvoices: async (userId) => {
        if (isDemoActive()) {
          const data = getDemoData().invoices
          set({ invoices: data, _invoicesTs: Date.now() })
          return { data, error: null }
        }
        const { invoices, _invoicesTs } = get()
        if (invoices.length > 0 && Date.now() - _invoicesTs < 120_000) return { data: invoices, error: null }
        set({ loading: true })
        const { data, error } = await api.getInvoices(userId)
        if (!error && data) set({ invoices: data, _invoicesTs: Date.now() })
        set({ loading: false })
        return { data, error }
      },

      loadCustomers: async (userId) => {
        if (isDemoActive()) {
          const data = getDemoData().customers
          set({ customers: data, _customersTs: Date.now() })
          return { data, error: null }
        }
        const { customers, _customersTs } = get()
        if (customers.length > 0 && Date.now() - _customersTs < 120_000) return { data: customers, error: null }
        set({ loading: true })
        const { data, error } = await api.getCustomers(userId)
        if (!error && data) set({ customers: data, _customersTs: Date.now() })
        set({ loading: false })
        return { data, error }
      },

      loadReminders: async (userId) => {
        if (isDemoActive()) {
          const data = getDemoData().reminders
          set({ reminders: data, _remindersTs: Date.now() })
          return { data, error: null }
        }
        const { reminders, _remindersTs } = get()
        if (reminders.length > 0 && Date.now() - _remindersTs < 120_000) return { data: reminders, error: null }
        set({ loading: true })
        const { data, error } = await api.getReminders(userId)
        if (!error && data) set({ reminders: data, _remindersTs: Date.now() })
        set({ loading: false })
        return { data, error }
      },

      loadProfile: async (userId) => {
        if (isDemoActive()) {
          const data = { ...getDemoData().profile, email: getDemoSession()?.user?.email || getDemoData().profile.email }
          set({
            settings: { full_name: data.full_name || '', company_name: data.company_name || '', email: data.email || '', default_currency: data.default_currency || 'USD' },
            _profileTs: Date.now(),
          })
          return { data, error: null }
        }
        const { _profileTs, settings } = get()
        if (settings.full_name && Date.now() - _profileTs < 120_000) return { data: settings, error: null }
        const { data, error } = await api.getProfile(userId)
        if (!error && data) {
          set({
            settings: { full_name: data.full_name || '', company_name: data.company_name || '', email: data.email || '', default_currency: data.default_currency || 'USD' },
            _profileTs: Date.now(),
          })
        }
        return { data, error }
      },
      
      // Invoice operations with Supabase
      addInvoice: async (invoice) => {
        // TODO(remove-demo-users): local-only mutation in demo mode
        if (isDemoActive()) {
          const data = { id: crypto.randomUUID(), created_at: new Date().toISOString(), status: 'draft', ...invoice }
          set((state) => ({ invoices: [data, ...state.invoices] }))
          return { data, error: null }
        }
        set({ loading: true })
        const { data, error } = await api.createInvoice(invoice)
        if (!error && data) {
          set((state) => ({ invoices: [data, ...state.invoices] }))
        }
        set({ loading: false })
        return { data, error }
      },

      updateInvoice: async (id, updates) => {
        // TODO(remove-demo-users): local-only mutation in demo mode
        if (isDemoActive()) {
          let data = null
          set((state) => {
            data = state.invoices.find((inv) => inv.id === id) ? { ...state.invoices.find((inv) => inv.id === id), ...updates } : null
            return { invoices: state.invoices.map((inv) => inv.id === id ? { ...inv, ...updates } : inv) }
          })
          return { data, error: data ? null : { message: 'Not found' } }
        }
        set({ loading: true })
        const { data, error } = await api.updateInvoice(id, updates)
        if (!error && data) {
          set((state) => ({
            invoices: state.invoices.map(inv => inv.id === id ? data : inv)
          }))
        }
        set({ loading: false })
        return { data, error }
      },

      deleteInvoice: async (id) => {
        // TODO(remove-demo-users): local-only mutation in demo mode
        if (isDemoActive()) {
          set((state) => ({ invoices: state.invoices.filter((inv) => inv.id !== id) }))
          return { error: null }
        }
        set({ loading: true })
        const { error } = await api.deleteInvoice(id)
        if (!error) {
          set((state) => ({
            invoices: state.invoices.filter(inv => inv.id !== id)
          }))
        }
        set({ loading: false })
        return { error }
      },
      
      // Customer operations with Supabase
      addCustomer: async (customer) => {
        // TODO(remove-demo-users): local-only mutation in demo mode
        if (isDemoActive()) {
          const data = { id: crypto.randomUUID(), created_at: new Date().toISOString(), ...customer }
          set((state) => ({ customers: [...state.customers, data] }))
          return { data, error: null }
        }
        set({ loading: true })
        const { data, error } = await api.createCustomer(customer)
        if (!error && data) {
          set((state) => ({ customers: [...state.customers, data] }))
        }
        set({ loading: false })
        return { data, error }
      },

      updateCustomer: async (id, updates) => {
        // TODO(remove-demo-users): local-only mutation in demo mode
        if (isDemoActive()) {
          let data = null
          set((state) => {
            data = state.customers.find((c) => c.id === id) ? { ...state.customers.find((c) => c.id === id), ...updates } : null
            return { customers: state.customers.map((c) => c.id === id ? { ...c, ...updates } : c) }
          })
          return { data, error: data ? null : { message: 'Not found' } }
        }
        set({ loading: true })
        const { data, error } = await api.updateCustomer(id, updates)
        if (!error && data) {
          set((state) => ({
            customers: state.customers.map(cust => cust.id === id ? data : cust)
          }))
        }
        set({ loading: false })
        return { data, error }
      },

      deleteCustomer: async (id) => {
        // TODO(remove-demo-users): local-only mutation in demo mode
        if (isDemoActive()) {
          set((state) => ({ customers: state.customers.filter((c) => c.id !== id) }))
          return { error: null }
        }
        set({ loading: true })
        const { error } = await api.deleteCustomer(id)
        if (!error) {
          set((state) => ({
            customers: state.customers.filter(cust => cust.id !== id)
          }))
        }
        set({ loading: false })
        return { error }
      },
      
      // Reminder operations
      addReminder: async (reminder) => {
        // TODO(remove-demo-users): local-only mutation in demo mode
        if (isDemoActive()) {
          const inv = get().invoices.find((i) => i.id === reminder.invoice_id)
          const data = {
            id: crypto.randomUUID(),
            status: 'scheduled',
            sent_at: null,
            invoices: inv ? { invoice_number: inv.invoice_number, customer_name: inv.customer_name, customer_email: inv.customer_email, amount: inv.amount, due_date: inv.due_date } : null,
            ...reminder,
          }
          set((state) => ({ reminders: [...state.reminders, data] }))
          return { data, error: null }
        }
        set({ loading: true })
        const { data, error } = await api.createReminder(reminder)
        if (!error && data) {
          set((state) => ({ reminders: [...state.reminders, data] }))
        }
        set({ loading: false })
        return { data, error }
      },

      updateReminder: async (id, updates) => {
        // TODO(remove-demo-users): local-only mutation in demo mode
        if (isDemoActive()) {
          let data = null
          set((state) => {
            data = state.reminders.find((r) => r.id === id) ? { ...state.reminders.find((r) => r.id === id), ...updates } : null
            return { reminders: state.reminders.map((r) => r.id === id ? { ...r, ...updates } : r) }
          })
          return { data, error: data ? null : { message: 'Not found' } }
        }
        set({ loading: true })
        const { data, error } = await api.updateReminder(id, updates)
        if (!error && data) {
          set((state) => ({
            reminders: state.reminders.map(rem => rem.id === id ? data : rem)
          }))
        }
        set({ loading: false })
        return { data, error }
      },
      
      // Profile operations
      updateProfile: async (userId, updates) => {
        // TODO(remove-demo-users): local-only mutation in demo mode
        if (isDemoActive()) {
          const data = { ...(getDemoData().profile), ...updates }
          set({
            settings: {
              full_name: data.full_name || '',
              company_name: data.company_name || '',
              email: data.email || '',
              default_currency: data.default_currency || 'USD',
            }
          })
          return { data, error: null }
        }
        set({ loading: true })
        const { data, error } = await api.updateProfile(userId, updates)
        if (!error && data) {
          set({
            settings: {
              full_name: data.full_name || '',
              company_name: data.company_name || '',
              email: data.email || '',
              default_currency: data.default_currency || 'USD',
            }
          })
        }
        set({ loading: false })
        return { data, error }
      },
      
      logout: () => {
        clearDemoSession() // TODO(remove-demo-users)
        localStorage.removeItem('invoice-chaser-storage')
        try { sessionStorage.removeItem('sb-demo-auth') } catch { /* ignore */ }
        set({ user: null, session: null, userRole: null, userPlan: 'free', trialEndsAt: null, invoices: [], customers: [], reminders: [], _invoicesTs: 0, _customersTs: 0, _remindersTs: 0, _profileTs: 0 })
      },
      
      loadRole: async () => {
        // TODO(remove-demo-users): demo session returns seeded role/plan, no backend
        if (isDemoActive()) {
          const demo = getDemoSession()
          set({ userRole: demo.role, userPlan: demo.plan, trialEndsAt: null })
          return demo.role
        }
        try {
          const { role, plan, trialEndsAt } = await api.getUserRole(get().user)
          set({ userRole: role, userPlan: plan || 'free', trialEndsAt: trialEndsAt || null })
          return role
        } catch (e) {
          return null
        }
      },
    }),
    {
      name: 'invoice-chaser-storage',
      partialize: (state) => ({
        settings: state.settings,
        templates: state.templates,
      }),
    }
  )
)
