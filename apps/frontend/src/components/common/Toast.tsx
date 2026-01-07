import { CheckCircle, XCircle, Info, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/utils/cn'

export type ToastType = 'success' | 'error' | 'info' | 'warning'

export interface Toast {
  id: string
  message: string
  type: ToastType
  duration?: number
}

interface ToastProps {
  toasts: Toast[]
  onRemove: (id: string) => void
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center'
}

export default function Toast({ toasts, onRemove, position = 'top-right' }: ToastProps) {
  if (toasts.length === 0) return null

  const getIcon = (type: ToastType) => {
    const iconClass = 'h-5 w-5 flex-shrink-0'
    switch (type) {
      case 'success':
        return <CheckCircle className={cn(iconClass, 'text-rafiq-green-600 dark:text-rafiq-green-400')} />
      case 'error':
        return <XCircle className={cn(iconClass, 'text-rafiq-red-600 dark:text-rafiq-red-400')} />
      case 'warning':
        return <XCircle className={cn(iconClass, 'text-rafiq-orange-600 dark:text-rafiq-orange-400')} />
      case 'info':
      default:
        return <Info className={cn(iconClass, 'text-rafiq-blue-600 dark:text-rafiq-blue-400')} />
    }
  }

  const getToastStyles = (type: ToastType) => {
    const baseStyles = 'flex items-start gap-3 p-4 rounded-lg shadow-lg border backdrop-blur-sm'
    switch (type) {
      case 'success':
        return cn(
          baseStyles,
          'bg-rafiq-green-50 dark:bg-rafiq-green-900/20',
          'border-rafiq-green-200 dark:border-rafiq-green-800',
          'text-rafiq-green-900 dark:text-rafiq-green-100'
        )
      case 'error':
        return cn(
          baseStyles,
          'bg-rafiq-red-50 dark:bg-rafiq-red-900/20',
          'border-rafiq-red-200 dark:border-rafiq-red-800',
          'text-rafiq-red-900 dark:text-rafiq-red-100'
        )
      case 'warning':
        return cn(
          baseStyles,
          'bg-rafiq-orange-50 dark:bg-rafiq-orange-900/20',
          'border-rafiq-orange-200 dark:border-rafiq-orange-800',
          'text-rafiq-orange-900 dark:text-rafiq-orange-100'
        )
      case 'info':
      default:
        return cn(
          baseStyles,
          'bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20',
          'border-rafiq-blue-200 dark:border-rafiq-blue-800',
          'text-rafiq-blue-900 dark:text-rafiq-blue-100'
        )
    }
  }

  const positionClasses = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'top-center': 'top-4 left-1/2 -translate-x-1/2',
    'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2',
  }

  return (
    <div className={cn('fixed z-[9999] flex flex-col gap-2 max-w-sm w-full', positionClasses[position])}>
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={getToastStyles(toast.type)}
          >
            {getIcon(toast.type)}
            <span className="flex-1 text-sm font-medium">{toast.message}</span>
            <button
              className="flex-shrink-0 p-1 rounded hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
              onClick={() => onRemove(toast.id)}
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
