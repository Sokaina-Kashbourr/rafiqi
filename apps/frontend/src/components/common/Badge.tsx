import { ReactNode } from 'react'
import { cn } from '@/utils/cn'

export type BadgeVariant = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'yellow' | 'gray'
export type BadgeSize = 'sm' | 'md' | 'lg'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  size?: BadgeSize
  className?: string
  dot?: boolean
}

export default function Badge({
  children,
  variant = 'primary',
  size = 'md',
  className,
  dot = false,
}: BadgeProps) {
  const baseClasses = 'inline-flex items-center gap-1.5 font-medium rounded-full'
  
  const variantClasses = {
    primary: 'bg-rafiq-blue-100 dark:bg-rafiq-blue-900/30 text-rafiq-blue-700 dark:text-rafiq-blue-300',
    success: 'bg-rafiq-green-100 dark:bg-rafiq-green-900/30 text-rafiq-green-700 dark:text-rafiq-green-300',
    warning: 'bg-rafiq-orange-100 dark:bg-rafiq-orange-900/30 text-rafiq-orange-700 dark:text-rafiq-orange-300',
    danger: 'bg-rafiq-red-100 dark:bg-rafiq-red-900/30 text-rafiq-red-700 dark:text-rafiq-red-300',
    info: 'bg-rafiq-blue-100 dark:bg-rafiq-blue-900/30 text-rafiq-blue-700 dark:text-rafiq-blue-300',
    yellow: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300',
    gray: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
  }

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base',
  }

  const dotSizeClasses = {
    sm: 'h-1.5 w-1.5',
    md: 'h-2 w-2',
    lg: 'h-2.5 w-2.5',
  }

  const dotColorClasses = {
    primary: 'bg-rafiq-blue-600 dark:bg-rafiq-blue-400',
    success: 'bg-rafiq-green-600 dark:bg-rafiq-green-400',
    warning: 'bg-rafiq-orange-600 dark:bg-rafiq-orange-400',
    danger: 'bg-rafiq-red-600 dark:bg-rafiq-red-400',
    info: 'bg-rafiq-blue-600 dark:bg-rafiq-blue-400',
    yellow: 'bg-yellow-600 dark:bg-yellow-400',
    gray: 'bg-gray-600 dark:bg-gray-400',
  }

  return (
    <span className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}>
      {dot && (
        <span className={cn('rounded-full', dotSizeClasses[size], dotColorClasses[variant])} />
      )}
      {children}
    </span>
  )
}
