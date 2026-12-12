const BASE = import.meta.env.VITE_API_URL || '/api/v1'

export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

export async function request(path, { method = 'GET', body, headers = {} } = {}) {
  const token = sessionStorage.getItem('access_token')

  const requestHeaders = {
    ...headers,
  }

  if (body !== undefined) {
    requestHeaders['Content-Type'] = 'application/json'
  }

  if (token) {
    requestHeaders.Authorization = `Bearer ${token}`
  }

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: requestHeaders,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  const data = await res.json().catch(() => null)

  if (!res.ok) {
    const detail = data?.detail

    const message = Array.isArray(detail)
      ? detail.map((error) => error.msg).join(', ')
      : detail || data?.message || `Request failed (${res.status})`

    throw new Error(message)
  }

  return data
}