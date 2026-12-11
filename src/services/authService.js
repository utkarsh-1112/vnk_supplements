import { request, USE_MOCK } from './api'

// POST /api/auth/login
// Body is EITHER { email, password } OR { phone, password }   (phone in international format, e.g. "+971501234567")
export const login = (credentials) =>
  USE_MOCK
    ? Promise.resolve({ user: credentials })
    : request('/auth/login', { method: 'POST', body: credentials })

// POST /api/auth/register
export const register = (payload) =>
  USE_MOCK ? Promise.resolve({ user: payload }) : request('/auth/register', { method: 'POST', body: payload })
