import { request, USE_MOCK } from './api'

export const register = (payload) =>
  USE_MOCK
    ? Promise.resolve({ customer: payload })
    : request('/auth/register', {
        method: 'POST',
        body: payload,
      })

export const login = async (credentials) => {
  if (USE_MOCK) {
    return { customer: credentials }
  }

  const data = await request('/auth/login', {
    method: 'POST',
    body: credentials,
  })

  sessionStorage.setItem('access_token', data.access_token)

  return data
}

export const getCurrentCustomer = () =>
  request('/auth/me')

export const logout = () => {
  sessionStorage.removeItem('access_token')
}