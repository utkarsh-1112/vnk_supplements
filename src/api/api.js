import { PRODUCTS } from '../data/products'

/* 1. CONFIG */
const BASE_URL = import.meta.env.VITE_API_URL || '/api/v1'
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'
const MOCK_PRODUCTS = USE_MOCK || import.meta.env.VITE_MOCK_PRODUCTS === 'true'
/* 2. ENDPOINTS (paths only, edit them here) */
export const ENDPOINTS = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
  },
  products: {
    list: '/products',
    detail: (id) => `/products/${id}`,
  },
  orders: {
    create: '/orders',
  },
  contact: {
    send: '/contact',
    newsletter: '/newsletter',
  },
}

/* 3. REQUEST (token + error handling) */
const TOKEN_KEY = 'access_token'
export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (t) => localStorage.setItem(TOKEN_KEY, t)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)

async function request(path, { method = 'GET', body, params } = {}) {
  const query = params
    ? '?' + new URLSearchParams(Object.entries(params).filter(([, v]) => v != null))
    : ''
  const token = getToken()

  let res
  try {
    res = await fetch(`${BASE_URL}${path}${query}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?')
  }

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    const d = data.detail
    const detail = Array.isArray(d) ? d.map((x) => x.msg).join(', ') : d
    const err = new Error(data.message || data.error || detail || `Request failed (${res.status})`)
    err.status = res.status
    throw err
  }
  return data
}

const wait = (ms = 600) => new Promise((r) => setTimeout(r, ms))

/* 4. API CALLS */
    const WRONG_LOGIN = 'Wrong email/phone or password. Please try again.'

    const MOCK_KEY = 'mock_users'
    const mockUsers = () => JSON.parse(localStorage.getItem(MOCK_KEY) || '[]')
    function mockLogin(c) {
    const user = mockUsers().find(
        (u) => ((c.email && u.email === c.email) || (c.phone && u.phone === c.phone)) && u.password === c.password
    )
    if (!user) throw new Error(WRONG_LOGIN)
    return { user }
    }
    function mockRegister(payload) {
    const users = mockUsers()
    if (users.some((u) => u.email === payload.email || u.phone === payload.phone)) throw new Error('Account already exists.')
    localStorage.setItem(MOCK_KEY, JSON.stringify([...users, payload]))
    return { user: payload }
    }
export const authApi = {
   async login(credentials) {
    if (USE_MOCK) return mockLogin(credentials)

    let data
    try {
      data = await request(ENDPOINTS.auth.login, { method: 'POST', body: credentials })
    } catch (err) {
      if ([400, 401, 403, 404, 422].includes(err.status)) throw new Error(WRONG_LOGIN)
      throw err
    }

    const token = data.access_token || data.token
    if (!token) throw new Error(WRONG_LOGIN)
    setToken(token)
    return data
  },
  register(payload) {
    if (USE_MOCK) return Promise.resolve({ user: payload })
    return request(ENDPOINTS.auth.register, { method: 'POST', body: payload })
  },
  logout() {
    clearToken()
  },
}

const inCategory = (p, slug) => [].concat(p.category).includes(slug)

const toArray = (d) => (Array.isArray(d) ? d : d?.products || d?.items || d?.data || d?.results || [])

export const productApi = {
  async list(category) {
    if (MOCK_PRODUCTS) return category ? PRODUCTS.filter((p) => inCategory(p, category)) : PRODUCTS
    return toArray(await request(ENDPOINTS.products.list, { params: { category } }))
  },
  async detail(id) {
    if (MOCK_PRODUCTS) return PRODUCTS.find((p) => p.id === id) || null
    return request(ENDPOINTS.products.detail(id))
  },
}

export const orderApi = {
  async create(items) {
    if (USE_MOCK) return { orderId: 'MOCK-1001' }
    return request(ENDPOINTS.orders.create, { method: 'POST', body: { items } })
  },
}

export const contactApi = {
  async send(data) {
    if (USE_MOCK) { await wait(); return { ok: true } }
    return request(ENDPOINTS.contact.send, { method: 'POST', body: data })
  },
  async subscribe(email) {
    if (USE_MOCK) { await wait(); return { ok: true } }
    return request(ENDPOINTS.contact.newsletter, { method: 'POST', body: { email } })
  },
}