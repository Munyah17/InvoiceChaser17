import * as realApi from './api'
import { demoApi } from '../demo/api'
import { isDemoActive } from '../demo/session'

// Single seam between the store and the data layer. When a demo session is
// active, calls are served by src/demo/api.js (in-memory, sessionStorage
// backed); otherwise they go to the real Supabase api.js, which contains no
// demo logic of its own.
export const api = new Proxy(realApi, {
  get(target, prop) {
    if (isDemoActive() && prop in demoApi) return demoApi[prop]
    return target[prop]
  },
})
