import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

function ProtectedRoute({ children, adminOnly = false }) {
  const { currentUser } = useAuth()

  if (!currentUser) {
    return <Navigate to="/login" />
  }

  if (adminOnly && currentUser.role !== 'admin') {
    return <Navigate to="/dashboard" />
  }

  return children
}

export default ProtectedRoute
