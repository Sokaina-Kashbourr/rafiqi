import { LucideIcon } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

interface SidebarOptionProps {
  Icon: LucideIcon
  title: string
  path: string
  selected: string
  setSelected: (title: string) => void
  open: boolean
  notifications?: number
}

export const SidebarOption = ({
  Icon,
  title,
  path,
  selected,
  setSelected,
  open,
  notifications,
}: SidebarOptionProps) => {
  const location = useLocation()
  // Check if current path matches exactly or starts with the menu path (for nested routes)
  const isSelected = location.pathname === path || location.pathname.startsWith(path + '/')

  const handleClick = () => {
    setSelected(title)
  }

  return (
    <Link
      to={path}
      onClick={handleClick}
      className={`relative flex h-11 w-full items-center rounded-md transition-all duration-200 ${
        isSelected
          ? 'bg-rafiq-blue-50 dark:bg-rafiq-blue-900/50 text-rafiq-blue-700 dark:text-rafiq-blue-300 shadow-sm border-l-2 border-rafiq-blue-500'
          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200'
      }`}
    >
      <div className="grid h-full w-12 place-content-center">
        <Icon className="h-4 w-4" />
      </div>
      {open && (
        <span
          className={`text-sm font-medium transition-opacity duration-200 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {title}
        </span>
      )}
      {notifications && open && (
        <span className="absolute right-3 flex h-5 w-5 items-center justify-center rounded-full bg-rafiq-blue-500 dark:bg-rafiq-blue-600 text-xs text-white font-medium">
          {notifications}
        </span>
      )}
    </Link>
  )
}

