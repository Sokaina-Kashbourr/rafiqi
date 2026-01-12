import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { authService } from '@/services/auth'

interface ProtectedRouteProps {
  requiredRole?: 'student' | 'admin' | 'center'
}

export default function ProtectedRoute({ requiredRole }: ProtectedRouteProps) {
  const location = useLocation()
  const isAuthenticated = authService.isAuthenticated()

  // Check authentication BEFORE rendering
  if (!isAuthenticated) {
    // Save the intended destination for redirect after login
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  // Check role if required
  if (requiredRole) {
    const userRole = authService.getUserRole()
    if (userRole !== requiredRole) {
      // Redirect to user's own dashboard instead of unauthorized page
      if (userRole === 'admin') {
        return <Navigate to="/admin/dashboard" replace />
      } else if (userRole === 'center') {
        return <Navigate to="/center/dashboard" replace />
      } else if (userRole === 'student') {
        return <Navigate to="/student/dashboard" replace />
      } else {
        // If role is unknown, redirect to login
        return <Navigate to="/login" state={{ from: location.pathname }} replace />
      }
    }
  }

  return <Outlet />
}
