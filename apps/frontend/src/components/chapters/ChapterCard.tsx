import { FileText } from 'lucide-react'
import type { Chapter } from '@/types'

interface ChapterCardProps {
  chapter: Chapter & { description?: string }
  onClick?: () => void
}

export const ChapterCard = ({ chapter, onClick }: ChapterCardProps) => {
  return (
    <div
      className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20 rounded-lg">
          <FileText className="h-5 w-5 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
        </div>
      </div>
      <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-2">
        {chapter.name}
      </h3>
      {chapter.description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
          {chapter.description}
        </p>
      )}
    </div>
  )
}
