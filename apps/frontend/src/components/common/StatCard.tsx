import { LucideIcon } from 'lucide-react'
import { TrendingUp } from 'lucide-react'

interface StatCardProps {
  icon: LucideIcon
  title: string
  value: string
  change: string
  iconBgColor: string
  iconColor: string
}

export const StatCard = ({
  icon: Icon,
  title,
  value,
  change,
  iconBgColor,
  iconColor,
}: StatCardProps) => {
  return (
    <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 ${iconBgColor} rounded-lg`}>
          <Icon className={`h-5 w-5 ${iconColor}`} />
        </div>
        <TrendingUp className="h-4 w-4 text-rafiq-green-500" />
      </div>
      <h3 className="font-medium text-gray-600 dark:text-gray-400 mb-1">{title}</h3>
      <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{value}</p>
      <p className="text-sm text-rafiq-green-600 dark:text-rafiq-green-400 mt-1">{change}</p>
    </div>
  )
}

