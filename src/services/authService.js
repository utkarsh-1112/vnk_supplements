import { request, USE_MOCK } from './api'

// POST /api/auth/login   { email, password }
export const login = (email, password) =>
  USE_MOCK ? Promise.resolve({ user: { email } }) : request('/auth/login', { method: 'POST', body: { email, password } })

// POST /api/auth/register
export const register = (payload) =>
  USE_MOCK ? Promise.resolve({ user: payload }) : request('/auth/register', { method: 'POST', body: payload })
