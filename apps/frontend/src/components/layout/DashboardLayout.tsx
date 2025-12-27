import { ReactNode, useState, useEffect } from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import StudentProfileModal from '@/components/student/StudentProfileModal'
import type { UserRole } from '@/types'

interface DashboardLayoutProps {
  children: ReactNode
  userRole: UserRole
  userName?: string
  userPlan?: string
}

export const DashboardLayout = ({
  children,
  userRole,
  userName = 'User Name Here',
  userPlan = 'Plan Here',
}: DashboardLayoutProps) => {
  const [isDark, setIsDark] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [isDark])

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
            onUpdate={() => {
              // Refresh user data if needed
              window.location.reload()
            }}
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
