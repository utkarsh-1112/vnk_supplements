import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { getAddresses, saveAddress, deleteAddress, setDefaultAddress } from '../services/addressService'

// Gives any page the logged-in user's addresses plus save / remove / makeDefault.
// Every page that uses it stays in sync: change an address on one page and the others update too.
export default function useAddresses() {
  const { user } = useAuth()
  const [addresses, setAddresses] = useState(() => (user ? getAddresses(user) : []))

  useEffect(() => {
    const reload = () => setAddresses(user ? getAddresses(user) : [])
    reload()
    window.addEventListener('addresses-changed', reload)   // same tab
    window.addEventListener('storage', reload)             // other browser tabs
    return () => {
      window.removeEventListener('addresses-changed', reload)
      window.removeEventListener('storage', reload)
    }
  }, [user])

  return {
    addresses,
    save: (a) => setAddresses(saveAddress(user, a)),
    remove: (id) => setAddresses(deleteAddress(user, id)),
    makeDefault: (id) => setAddresses(setDefaultAddress(user, id)),
  }
}