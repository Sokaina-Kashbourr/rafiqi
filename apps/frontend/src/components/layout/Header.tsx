import { Bell, Moon, Sun, User, Menu } from 'lucide-react'

interface HeaderProps {
  isDark: boolean
  setIsDark: (isDark: boolean) => void
  isMobileMenuOpen?: boolean
  setIsMobileMenuOpen?: (open: boolean) => void
  onProfileClick?: () => void
}

export const Header = ({
  isDark,
  setIsDark,
  isMobileMenuOpen = false,
  setIsMobileMenuOpen,
  onProfileClick,
}: HeaderProps) => {
  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm">
      <div className="flex items-center justify-between px-3 py-2 md:px-6 md:py-4">
        <div className="flex items-center gap-2 md:gap-4">
          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen?.(!isMobileMenuOpen)}
            className="md:hidden p-1.5 md:p-2 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
          >
            <Menu className="h-4 w-4 md:h-5 md:w-5" />
          </button>
          <div>
            <h1 className="text-lg md:text-2xl font-bold text-gray-900 dark:text-gray-100">
              Dashboard
            </h1>
            <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 mt-0.5 hidden md:block">
              Welcome back to your dashboard
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 md:gap-4">
          <button className="relative p-1.5 md:p-2 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors">
            <Bell className="h-4 w-4 md:h-5 md:w-5" />
            <span className="absolute -top-0.5 -right-0.5 md:-top-1 md:-right-1 h-2 w-2 md:h-3 md:w-3 bg-rafiq-red-500 rounded-full"></span>
          </button>
          <button
            onClick={() => setIsDark(!isDark)}
            className="flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
          >
            {isDark ? (
              <Sun className="h-3.5 w-3.5 md:h-4 md:w-4" />
            ) : (
              <Moon className="h-3.5 w-3.5 md:h-4 md:w-4" />
            )}
          </button>
          <button
            onClick={onProfileClick}
            className="p-1.5 md:p-2 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
          >
            <User className="h-4 w-4 md:h-5 md:w-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
