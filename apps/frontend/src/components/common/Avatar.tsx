import { cn } from '@/utils/cn'

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

interface AvatarProps {
  src?: string | null
  alt?: string
  name?: string
  size?: AvatarSize
  className?: string
  fallbackBg?: string
  fallbackText?: string
}

export default function Avatar({
  src,
  alt,
  name,
  size = 'md',
  className,
  fallbackBg = 'bg-yellow-200 dark:bg-yellow-300',
  fallbackText = 'text-gray-700 dark:text-gray-800',
}: AvatarProps) {
  const sizeClasses = {
    xs: 'h-6 w-6 text-xs',
    sm: 'h-8 w-8 text-sm',
    md: 'h-10 w-10 text-base',
    lg: 'h-12 w-12 text-lg',
    xl: 'h-16 w-16 text-xl',
  }

  const getInitials = (name?: string): string => {
    if (!name) return '?'
    const words = name.trim().split(/\s+/)
    if (words.length === 1) return words[0][0].toUpperCase()
    return (words[0][0] + words[words.length - 1][0]).toUpperCase()
  }

  const initials = getInitials(name || alt)

  return (
    <div
      className={cn(
        'relative flex items-center justify-center rounded-full overflow-hidden flex-shrink-0',
        'font-semibold',
        sizeClasses[size],
        fallbackBg,
        fallbackText,
        className
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt || name || 'Avatar'}
          className="w-full h-full object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement
            target.style.display = 'none'
            const parent = target.parentElement
            if (parent) {
              parent.innerHTML = `<div class="w-full h-full rounded-full flex items-center justify-center font-semibold ${fallbackText} ${sizeClasses[size]} ${fallbackBg}">${initials}</div>`
            }
          }}
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  )
}
