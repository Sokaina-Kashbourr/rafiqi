import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Home,
  BookOpen,
  FileText,
  HelpCircle,
  BarChart3,
  Users,
  ChevronDown,
  ChevronsRight,
  GraduationCap,
  Building2,
  UserCircle,
  LogOut,
} from 'lucide-react'
import { SidebarOption } from './SidebarOption'
import { SidebarTitle } from './SidebarTitle'
import { SidebarToggle } from './SidebarToggle'
import { authService } from '@/services/auth'
import { useToast } from '@/context/ToastContext'
import type { UserRole } from '@/types'
import type { LucideIcon } from 'lucide-react'

interface MenuItem {
  icon: LucideIcon
  title: string
  path: string
  notifications?: number
}

interface SidebarProps {
  userRole: UserRole
  userName: string
  userPlan: string
  isMobileMenuOpen?: boolean
  setIsMobileMenuOpen?: (open: boolean) => void
}

  const getMenuItems = (role: UserRole): MenuItem[] => {
  const commonItems: MenuItem[] = [
    { icon: Home, title: 'Dashboard', path: `/${role}/dashboard` },
  ]

  switch (role) {
    case 'student':
      return [
        ...commonItems,
        { icon: BookOpen, title: 'Subjects', path: '/student/subjects' },
        { icon: FileText, title: 'Chapters', path: '/student/chapters' },
        { icon: HelpCircle, title: 'Quizzes', path: '/student/quizzes' },
        { icon: Building2, title: 'Centers', path: '/student/centers' },
        { icon: GraduationCap, title: 'Courses', path: '/student/courses' },
      ]

    case 'admin':
      return [
        ...commonItems,
        { icon: BookOpen, title: 'Subjects', path: '/admin/subjects' },
        { icon: FileText, title: 'Chapters', path: '/admin/chapters' },
        { icon: HelpCircle, title: 'Questions', path: '/admin/questions' },
        { icon: Users, title: 'Students', path: '/admin/students', notifications: 12 },
        { icon: Building2, title: 'Centers', path: '/admin/centers', notifications: 3 },
        { icon: BarChart3, title: 'Statistics', path: '/admin/statistics' },
      ]

    case 'center':
      return [
        ...commonItems,
        { icon: GraduationCap, title: 'Courses', path: '/center/courses' },
        { icon: UserCircle, title: 'Profile', path: '/center/profile' },
      ]

    default:
      return commonItems
  }
}

export const Sidebar = ({
  userRole,
  userName,
  userPlan,
  isMobileMenuOpen = false,
  setIsMobileMenuOpen,
}: SidebarProps) => {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [open, setOpen] = useState(true)
  const menuItems = getMenuItems(userRole)

  // On mobile, always show expanded when menu is open
  const isExpanded = isMobileMenuOpen ? true : open

  const handleItemClick = () => {
    // Close mobile menu when item is clicked
    if (setIsMobileMenuOpen && isMobileMenuOpen) {
      setIsMobileMenuOpen(false)
    }
  }

  const handleLogout = async () => {
    try {
      // Get user name for goodbye message
      const currentUserName = userName || 'there'
      
      await authService.logout()
      
      // Show goodbye toast
      showToast(`Goodbye, ${currentUserName}! See you soon.`, 'info')
      
      // Small delay to show toast before navigation
      setTimeout(() => {
        navigate('/login')
      }, 500)
    } catch (error) {
      console.error('Logout error:', error)
      // Still show goodbye message and navigate even if logout API call fails
      const currentUserName = userName || 'there'
      showToast(`Goodbye, ${currentUserName}! See you soon.`, 'info')
      setTimeout(() => {
        navigate('/login')
      }, 500)
    }
  }

  return (
    <nav
      className={`fixed md:sticky top-0 h-screen shrink-0 border-r transition-all duration-300 ease-in-out z-50 ${
        isExpanded ? 'w-64' : 'w-16'
      } ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      } border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-2 shadow-sm`}
    >
      <SidebarTitle open={isExpanded} userName={userName} userPlan={userPlan} />

      <div className="space-y-1 mb-8">
        {menuItems.map((item) => (
          <div key={item.title} onClick={handleItemClick}>
            <SidebarOption
              Icon={item.icon}
              title={item.title}
              path={item.path}
              selected={item.title}
              setSelected={() => {}}
              open={isExpanded}
              notifications={item.notifications}
            />
          </div>
        ))}
      </div>

      {/* Logout Button */}
      <div className="pt-4 border-t border-gray-200 dark:border-gray-800 mt-auto">
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors ${
            !isExpanded ? 'justify-center' : ''
          }`}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {isExpanded && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>

      {/* Hide toggle on mobile */}
      <div className="hidden md:block mt-4">
        <SidebarToggle open={open} setOpen={setOpen} />
      </div>
    </nav>
  )
}
