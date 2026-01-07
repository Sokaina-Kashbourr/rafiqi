import { ReactNode } from 'react'

interface EmptyStateProps {
  title?: string
  description?: string
  action?: ReactNode
  illustration?: string
  className?: string
}

export default function EmptyState({
  title = 'Nothing here',
  description = 'No content available yet.',
  action,
  illustration,
  className = '',
}: EmptyStateProps) {
  return (
    <div className={`flex flex-col items-center text-center gap-3 ${className}`}>
      {illustration && (
        <img src={illustration} alt="" className="w-48 h-48 object-contain opacity-90" />
      )}
      {title && <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>}
      {description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 max-w-md">{description}</p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
