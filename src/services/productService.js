import { request, USE_MOCK } from './api'
import { PRODUCTS } from '../data/products'

const inCategory = (p, slug) => [].concat(p.category).includes(slug)

// GET /api/products?category=mens
export const getProducts = async (category) => {
  if (USE_MOCK) return category ? PRODUCTS.filter((p) => inCategory(p, category)) : PRODUCTS
  return request(`/products${category ? `?category=${category}` : ''}`)
}

// GET /api/products/:id
export const getProductById = async (id) => {
  if (USE_MOCK) return PRODUCTS.find((p) => p.id === id) || null
  return request(`/products/${id}`)
}
