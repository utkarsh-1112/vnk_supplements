import { request, USE_MOCK } from './api'

const fake = () => new Promise((r) => setTimeout(() => r({ ok: true }), 600))

// POST /api/contact   { name, email, message }
export const sendContactMessage = (data) => (USE_MOCK ? fake() : request('/contact', { method: 'POST', body: data }))

// POST /api/newsletter   { email }
export const subscribeNewsletter = (email) => (USE_MOCK ? fake() : request('/newsletter', { method: 'POST', body: { email } }))
