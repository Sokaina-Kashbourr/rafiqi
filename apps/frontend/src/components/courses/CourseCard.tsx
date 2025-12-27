import { GraduationCap, Calendar, User } from 'lucide-react'
import type { Course } from '@/types/course.types'

interface CourseCardProps {
  course: Course
  onClick?: () => void
}

export const CourseCard = ({ course, onClick }: CourseCardProps) => {
  const formatDate = (date?: string) => {
    if (!date) return 'N/A'
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div
      className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20 rounded-lg">
          <GraduationCap className="h-5 w-5 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
        </div>
      </div>
      <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-2">
        {course.title}
      </h3>
      {course.description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4">
          {course.description}
        </p>
      )}
      <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
        {course.teacher && (
          <div className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span>{course.teacher}</span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4" />
          <span>{formatDate(course.start_date)}</span>
          {course.end_date && <span> - {formatDate(course.end_date)}</span>}
        </div>
        {course.center && (
          <div className="text-xs text-gray-500 dark:text-gray-500">
            {typeof course.center === 'object' ? (course.center as any).user?.name || 'N/A' : 'N/A'}
          </div>
        )}
      </div>
    </div>
  )
}
