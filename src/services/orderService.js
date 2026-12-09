import { request, USE_MOCK } from './api'

// POST /api/orders   { items: [{ id, qty }] }
export const createOrder = (items) =>
  USE_MOCK ? Promise.resolve({ orderId: 'MOCK-1001' }) : request('/orders', { method: 'POST', body: { items } })
