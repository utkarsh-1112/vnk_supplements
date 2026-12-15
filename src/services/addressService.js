// Saved addresses.
// For now they are stored in this browser (localStorage), one list per logged-in user.
// BACKEND: when the API is ready, replace the body of each function with a request(), e.g.
//   getAddresses  -> request('/addresses')                                 GET
//   saveAddress   -> request('/addresses', { method: 'POST', body })       (or PUT /addresses/:id to edit)
//   deleteAddress -> request(`/addresses/${id}`, { method: 'DELETE' })
const keyFor = (user) => `addresses:${user.email || user.phone}`

const read = (user) => {
  try { return JSON.parse(localStorage.getItem(keyFor(user)) || '[]') } catch { return [] }
}

const write = (user, list) => {
  localStorage.setItem(keyFor(user), JSON.stringify(list))
  window.dispatchEvent(new Event('addresses-changed'))   // tells every page to refresh its copy
  return list
}

export const getAddresses = (user) => read(user)

// Adds a new address, or updates it if it already has an id. Returns the new list.
export const saveAddress = (user, address) => {
  let list = read(user)
  const saved = { ...address, id: address.id || String(Date.now()) }

  list = list.some((a) => a.id === saved.id)
    ? list.map((a) => (a.id === saved.id ? saved : a))
    : [...list, saved]

  // first address is always the default; ticking "default" un-ticks the others
  if (list.length === 1) list[0].isDefault = true
  if (saved.isDefault) list = list.map((a) => ({ ...a, isDefault: a.id === saved.id }))
  return write(user, list)
}

export const deleteAddress = (user, id) => {
  let list = read(user).filter((a) => a.id !== id)
  if (list.length && !list.some((a) => a.isDefault)) list[0].isDefault = true
  return write(user, list)
}

export const setDefaultAddress = (user, id) =>
  write(user, read(user).map((a) => ({ ...a, isDefault: a.id === id })))