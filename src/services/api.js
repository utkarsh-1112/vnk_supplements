// Single fetch wrapper. Backend endpoints are defined in the *Service.js files only.
const BASE = import.meta.env.VITE_API_URL || '/api'
export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export async function request(path, { method = 'GET', body, headers } = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...headers },
    credentials: 'include',
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message || `Request failed (${res.status})`)
  return res.json()
}
