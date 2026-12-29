import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
export default function PrivateRoute({ adminOnly }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />
  return <Outlet />
}
