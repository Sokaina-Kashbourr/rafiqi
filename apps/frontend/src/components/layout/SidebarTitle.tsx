import { ChevronDown } from 'lucide-react'
import { Logo } from './Logo'

interface SidebarTitleProps {
  open: boolean
  userName: string
  userPlan: string
}

export const SidebarTitle = ({ open, userName, userPlan }: SidebarTitleProps) => {
  return (
    <div className="mb-6 border-b border-gray-200 dark:border-gray-800 pb-4">
      <div className="flex cursor-pointer items-center justify-between rounded-md p-2 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800">
        <div className="flex items-center gap-3">
          <Logo />
          {open && (
            <div
              className={`transition-opacity duration-200 ${
                open ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="flex items-center gap-2">
                <div>
                  <span className="block text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {userName}
                  </span>
                  <span className="block text-xs text-gray-500 dark:text-gray-400">
                    {userPlan}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
        {open && (
          <ChevronDown className="h-4 w-4 text-gray-400 dark:text-gray-500" />
        )}
      </div>
    </div>
  )
}

