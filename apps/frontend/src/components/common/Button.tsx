import { ButtonHTMLAttributes, ReactNode, AnchorHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { cn } from '@/utils/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'success' | 'yellow' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

interface BaseButtonProps {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  fullWidth?: boolean
  to?: string
}

interface ButtonProps extends BaseButtonProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> {
  to?: never
}

interface LinkButtonProps extends BaseButtonProps, Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> {
  to: string
}

type ButtonComponentProps = ButtonProps | LinkButtonProps

export default function Button({
  children,
  variant = 'yellow',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className,
  disabled,
  to,
  ...props
}: ButtonComponentProps) {
  const baseClasses = 'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all transform focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none'
  
  const variantClasses = {
    primary: 'bg-rafiq-blue-600 dark:bg-rafiq-blue-500 text-white hover:bg-rafiq-blue-700 dark:hover:bg-rafiq-blue-600 focus:ring-rafiq-blue-500 shadow-md hover:shadow-lg hover:scale-105',
    secondary: 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 hover:bg-gray-300 dark:hover:bg-gray-600 focus:ring-gray-500 shadow-md hover:shadow-lg hover:scale-105',
    danger: 'bg-rafiq-red-600 dark:bg-rafiq-red-500 text-white hover:bg-rafiq-red-700 dark:hover:bg-rafiq-red-600 focus:ring-rafiq-red-500 shadow-md hover:shadow-lg hover:scale-105',
    success: 'bg-rafiq-green-600 dark:bg-rafiq-green-500 text-white hover:bg-rafiq-green-700 dark:hover:bg-rafiq-green-600 focus:ring-rafiq-green-500 shadow-md hover:shadow-lg hover:scale-105',
    yellow: 'bg-yellow-600 dark:bg-yellow-500 text-white hover:bg-yellow-700 dark:hover:bg-yellow-600 focus:ring-yellow-500 shadow-md hover:shadow-lg hover:scale-105',
    outline: 'border-2 border-gray-300 dark:border-gray-600 bg-transparent text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 focus:ring-gray-500 shadow-md hover:shadow-lg hover:scale-105',
    ghost: 'bg-transparent text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 focus:ring-gray-500',
  }

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs md:text-sm',
    md: 'px-4 py-2.5 md:px-6 md:py-3 text-sm md:text-base',
    lg: 'px-6 py-3 md:px-8 md:py-4 text-base md:text-lg',
  }

  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && 'w-full',
    className
  )

  const content = isLoading ? (
    <>
      <Loader2 className="h-4 w-4 animate-spin" />
      <span>Loading...</span>
    </>
  ) : (
    <>
      {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
    </>
  )

  // If 'to' prop is provided, render as Link
  if (to) {
    return (
      <Link
        to={to}
        className={classes}
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </Link>
    )
  }

  // Otherwise render as button
  return (
    <button
      className={classes}
      disabled={disabled || isLoading}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  )
}
