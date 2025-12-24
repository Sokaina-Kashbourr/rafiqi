import { LucideIcon } from 'lucide-react'

interface ActivityItemProps {
  icon: LucideIcon
  title: string
  description: string
  time: string
  color: 'green' | 'blue' | 'purple' | 'orange' | 'red'
}

const colorClasses = {
  green: {
    bg: 'bg-rafiq-green-50 dark:bg-rafiq-green-900/20',
    text: 'text-rafiq-green-600 dark:text-rafiq-green-400',
  },
  blue: {
    bg: 'bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20',
    text: 'text-rafiq-blue-600 dark:text-rafiq-blue-400',
  },
  purple: {
    bg: 'bg-rafiq-yellow-50 dark:bg-rafiq-yellow-900/20',
    text: 'text-rafiq-yellow-600 dark:text-rafiq-yellow-400',
  },
  orange: {
    bg: 'bg-rafiq-orange-50 dark:bg-rafiq-orange-900/20',
    text: 'text-rafiq-orange-600 dark:text-rafiq-orange-400',
  },
  red: {
    bg: 'bg-rafiq-red-50 dark:bg-rafiq-red-900/20',
    text: 'text-rafiq-red-600 dark:text-rafiq-red-400',
  },
}

export const ActivityItem = ({
  icon: Icon,
  title,
  description,
  time,
  color,
}: ActivityItemProps) => {
  const colors = colorClasses[color]

  return (
    <div className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer">
      <div className={`p-2 rounded-lg ${colors.bg}`}>
        <Icon className={`h-4 w-4 ${colors.text}`} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
          {title}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
          {description}
        </p>
      </div>
      <div className="text-xs text-gray-400 dark:text-gray-500">{time}</div>
    </div>
  )
}

