import { Navigate, Outlet } from 'react-router-dom'
import { authService } from '@/services/auth'

interface ProtectedRouteProps {
  requiredRole?: 'student' | 'admin' | 'center'
}

export default function ProtectedRoute({ requiredRole: _requiredRole }: ProtectedRouteProps) {
  const isAuthenticated = authService.isAuthenticated()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  // TODO: Implement role checking when getUserRole is added to authService
  // if (_requiredRole && userRole !== _requiredRole) {
  //   return <Navigate to="/unauthorized" replace />
  // }

  return <Outlet />
}
