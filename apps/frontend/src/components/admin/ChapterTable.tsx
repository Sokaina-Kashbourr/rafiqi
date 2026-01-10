import { useNavigate } from 'react-router-dom'
import { Edit, Trash2, FileText } from 'lucide-react'
import type { ChapterWithSubject } from '@/services/adminChapterService'

interface ChapterTableProps {
  chapters: ChapterWithSubject[]
  onDelete?: (chapter: ChapterWithSubject) => void
  onEdit?: (chapter: ChapterWithSubject) => void
}

export default function ChapterTable({ chapters, onDelete, onEdit }: ChapterTableProps) {
  const navigate = useNavigate()

  const handleRowClick = (subjectId: number, chapterId: number) => {
    navigate(`/admin/subjects/${subjectId}/chapters/${chapterId}/edit`)
  }

  const handleEdit = (e: React.MouseEvent, chapter: ChapterWithSubject) => {
    e.stopPropagation()
    if (onEdit) {
      onEdit(chapter)
    } else if (chapter.subject_id) {
      navigate(`/admin/subjects/${chapter.subject_id}/chapters/${chapter.id}/edit`)
    }
  }

  const handleDelete = (e: React.MouseEvent, chapter: ChapterWithSubject) => {
    e.stopPropagation()
    if (onDelete) {
      onDelete(chapter)
    }
  }

  if (chapters.length === 0) {
    return (
      <div className="text-center py-12">
        <FileText className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
        <p className="text-gray-500 dark:text-gray-400">No chapters found</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto w-full rounded-xl overflow-hidden">
      <table className="min-w-full divide-y divide-gray-300 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>
            <th
              scope="col"
              className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-100 sm:pl-6"
            >
              Chapter
            </th>
            <th
              scope="col"
              className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
            >
              Order
            </th>
            <th
              scope="col"
              className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
            >
              Description
            </th>
            <th
              scope="col"
              className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
            >
              Questions
            </th>
            <th
              scope="col"
              className="relative py-3.5 pl-3 pr-4 sm:pr-6"
            >
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-900">
          {chapters.map((chapter) => {
            const questionsCount = (chapter as any).questions_count ?? chapter.questions?.length ?? 0
            const chapterTitle = chapter.title || chapter.name || 'Unnamed Chapter'

            return (
              <tr
                key={chapter.id}
                onClick={() => chapter.subject_id && handleRowClick(chapter.subject_id, chapter.id)}
                className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-6">
                  <div className="flex items-center gap-3">
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {chapterTitle}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600 dark:text-gray-400">
                  {chapter.order ?? 'N/A'}
                </td>
                <td className="px-3 py-4 text-sm text-gray-600 dark:text-gray-400 max-w-xs truncate">
                  {chapter.description || 'No description'}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600 dark:text-gray-400">
                  {questionsCount} {questionsCount === 1 ? 'question' : 'questions'}
                </td>
                <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={(e) => handleEdit(e, chapter)}
                      className="text-rafiq-blue-600 dark:text-rafiq-blue-400 hover:text-rafiq-blue-700 dark:hover:text-rafiq-blue-300 p-1.5 rounded-md hover:bg-rafiq-blue-50 dark:hover:bg-rafiq-blue-900/20 transition-colors"
                      title="Edit"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(e, chapter)}
                      className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 p-1.5 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

