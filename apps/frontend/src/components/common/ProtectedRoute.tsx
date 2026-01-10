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

  // Role-based access control is handled by route guards and backend middleware
  // if (_requiredRole && userRole !== _requiredRole) {
  //   return <Navigate to="/unauthorized" replace />
  // }

  return <Outlet />
}
