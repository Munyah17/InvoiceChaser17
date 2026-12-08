# Efficiency & Issue Notes

All items below are resolved. Kept as a record of what changed and why.

## Security

- `subscribeToReminders` missing filter → reminders table now has `user_id`; the channel filters on `user_id=eq.<id>` and `getReminders` queries in a single call. *(Realtime helpers were later removed as dead code — nothing subscribed to them.)*
- `select('*')` over-fetch → all remaining wildcard selects in `src/lib/api.js` replaced with explicit column lists matched to the schema.

## Excessive / Duplicate Network Requests

- Double `getSession` on page load → `ProtectedRoute` verifies via `getUser()` once; App restore uses the session directly.
- `ensureUserRecord` upsert on every restore → `restoreSession` now does a cheap `head` count first and only writes when the row is missing. `SIGNED_IN` still upserts unconditionally (covers fresh signups).
- `getUserRole` called `auth.getUser()` → accepts the caller's user object; `loadRole` passes the store user, falling back to `getUser()` only when absent.
- `loadInvoices`/`loadReminders` on every Dashboard mount → 2-minute in-memory cache (`_invoicesTs`, `_customersTs`, `_remindersTs`, `_profileTs`) in the store.
- `getReminders` two sequential queries → single query via `reminders.user_id`.
- `AdminPage.fetchAll` refetching on every mount → 60s `lastFetchedAt` guard; Refresh button and post-mutation calls pass `force`.

## Broken / Unsafe Patterns

- `getPayments` nested query builder in `.in()` → replaced with `invoices!inner` join filtered by `invoices.user_id`. *(Function later removed — unused.)*
- WalletPage creation race → `upsert` with `onConflict: 'user_id'`.
- AdminPage querying possibly-missing `payments`/`subscriptions` tables → Supabase errors resolve as `data: null`, so `Promise.all` degrades gracefully; metrics show 0 instead of crashing.
- CustomersPage delete never worked → the invoice/customer merge never copied `id`, so `customer.id` was always undefined and the fallback `deleteCustomer(email)` matched nothing while showing a success toast. Merge now carries `id`; the button is disabled with an explanatory tooltip for invoice-derived rows, and failures show an error toast.

## Rendering Inefficiencies

- `mergedCustomers` rebuilt every render → merge + filter wrapped in `useMemo([invoices, customers, search])`.
- Search filters per keystroke → `useDeferredValue` on the AdminPage user search; the other lists stay synchronous (small N).

## Dead / Unused Code — removed

- `src/lib/api.js`: `getInvoiceById`, `getCustomerByEmail`, `getRemindersByInvoice`, `getPayments`, `createPayment`, `updatePayment`, `getSubscription`, `createSubscription`, `updateSubscription`, `getEmailTemplates`, `upsertEmailTemplate`, `checkOverdueInvoices`, `getInvoiceStats`, `subscribeToInvoices`, `subscribeToReminders`.
- Client-side demo mode (was marked `TODO(remove-demo-users)`): `src/lib/demo.js`, `src/lib/demoData.js`, `src/pages/DemoUsersPage.jsx`, the `/demo-users` route, `isDemoActive()` short-circuits in `useStore` and `ProtectedRoute`, and the `sb-demo-auth`/`invoice-chaser-demo-session` storage keys. The real backend demo-request system (`demo_requests` → `/api/admin` approve/reject → `api/_lib/demo-account.js`) is unchanged.
- `logout()` persist-key bug fixed earlier (`invoice-chaser-storage`); unused `canAccessAdmin` import removed from `AdminPage`.
