import { ReactNode, useState, useEffect } from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import StudentProfileModal from '@/components/student/StudentProfileModal'
import { authService } from '@/services/auth'
import type { UserRole } from '@/types'

interface DashboardLayoutProps {
  children: ReactNode
  userRole: UserRole
  userName?: string // Optional, will be fetched if not provided
  userPlan?: string
}

export const DashboardLayout = ({
  children,
  userRole,
  userName: propUserName,
  userPlan: propUserPlan = 'Plan Here',
}: DashboardLayoutProps) => {
  // Load dark mode preference from localStorage
  const [isDark, setIsDark] = useState(() => {
    const savedDarkMode = localStorage.getItem('darkMode')
    return savedDarkMode === 'true'
  })
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
  const [userName, setUserName] = useState<string>(
    userRole === 'student' ? 'User Name Here' : (propUserName || 'User Name Here')
  )
  const [userPlan, setUserPlan] = useState<string>(propUserPlan)

  // Fetch user name on mount (for student role, always fetch from localStorage/API)
  useEffect(() => {
    if (userRole === 'student') {
      const fetchUserName = async () => {
        try {
          // First try to get from localStorage (fast)
          const storedUser = localStorage.getItem('user')
          if (storedUser) {
            const user = JSON.parse(storedUser)
            if (user?.name) {
              setUserName(user.name)
              return
            }
          }

          // If not in localStorage, fetch from API
          const user = await authService.getCurrentStudent()
          if (user?.name) {
            setUserName(user.name)
            // Store in localStorage for future use
            localStorage.setItem('user', JSON.stringify(user))
          }
        } catch (error) {
          console.error('Error fetching user name:', error)
          // Keep default name if fetch fails
        }
      }

      fetchUserName()
    } else {
      // For non-student roles, use prop or default
      setUserName(propUserName || 'User Name Here')
    }
  }, [userRole]) // Only depend on userRole, not propUserName for student role

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    // Save dark mode preference to localStorage
    localStorage.setItem('darkMode', isDark.toString())
  }, [isDark])

  // Update user name when profile is updated
  const handleProfileUpdate = () => {
    // Refresh user data from localStorage
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      const user = JSON.parse(storedUser)
      if (user?.name) {
        setUserName(user.name)
      }
    }
  }

  return (
    <div className={`flex min-h-screen w-full ${isDark ? 'dark' : ''}`}>
      <div className="flex w-full bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
        {/* Mobile backdrop */}
        {isMobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
        
        {/* Student Profile Modal */}
        {userRole === 'student' && (
          <StudentProfileModal
            isOpen={isProfileModalOpen}
            onClose={() => setIsProfileModalOpen(false)}
            onUpdate={handleProfileUpdate}
          />
        )}
        
        <Sidebar
          userRole={userRole}
          userName={userName}
          userPlan={userPlan}
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
        />
        
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header
            isDark={isDark}
            setIsDark={setIsDark}
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
            onProfileClick={userRole === 'student' ? () => setIsProfileModalOpen(true) : undefined}
          />
          <div className="flex-1 bg-gray-50 dark:bg-gray-950 p-6 overflow-auto">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
