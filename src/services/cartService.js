
import { request } from './api'

// These routes are illustrative.
// Replace with your actual Swagger routes.

export const getCart = () =>
  request('/cart')

export const addToCart = (productId, quantity) =>
  request('/cart/items', {
    method: 'POST',
    body: {
      product_id: productId,
      quantity
    }
  })

export const updateCartItem = (itemId, quantity) =>
  request(`/cart/items/${itemId}`, {
    method: 'PATCH',
    body: { quantity }
  })

export const removeCartItem = (itemId) =>
  request(`/cart/items/${itemId}`, {
    method: 'DELETE'
  })

export const clearCart = () =>
  request('/cart', {
    method: 'DELETE'
  })
