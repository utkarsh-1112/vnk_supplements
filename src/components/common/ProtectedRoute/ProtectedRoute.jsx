import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../../context/AuthContext'

// Pages inside this wrapper are only for logged-in users. Everyone else goes to /login.
export default function ProtectedRoute() {
  const { isLoggedIn, loading } = useAuth()
  if (loading) return null                 // still checking the saved login, don't redirect yet
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />
}
