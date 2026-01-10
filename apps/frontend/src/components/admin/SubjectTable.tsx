import { useNavigate } from 'react-router-dom'
import { Edit, Trash2, BookOpen } from 'lucide-react'
import Badge from '@/components/common/Badge'
import type { Subject } from '@/types/subject.types'

interface SubjectTableProps {
  subjects: Subject[]
  onDelete?: (subject: Subject) => void
  onEdit?: (subject: Subject) => void
}

export default function SubjectTable({ subjects, onDelete, onEdit }: SubjectTableProps) {
  const navigate = useNavigate()

  const getStreamBadge = (stream?: { name?: string }) => {
    const streamName = stream?.name
    if (!streamName) {
      return { variant: 'gray' as const, label: 'No Stream' }
    }
    
    if (streamName === 'science') {
      return { variant: 'primary' as const, label: 'Science' }
    }
    if (streamName === 'literature') {
      return { variant: 'warning' as const, label: 'Literature' }
    }
    return { variant: 'gray' as const, label: 'No Stream' }
  }

  const handleRowClick = (id: number) => {
    navigate(`/admin/subjects/${id}/edit`)
  }

  const handleEdit = (e: React.MouseEvent, subject: Subject) => {
    e.stopPropagation()
    if (onEdit) {
      onEdit(subject)
    } else {
      navigate(`/admin/subjects/${subject.id}/edit`)
    }
  }

  const handleDelete = (e: React.MouseEvent, subject: Subject) => {
    e.stopPropagation()
    if (onDelete) {
      onDelete(subject)
    }
  }

  if (subjects.length === 0) {
    return (
      <div className="text-center py-12">
        <BookOpen className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
        <p className="text-gray-500 dark:text-gray-400">No subjects found</p>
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
              Subject
            </th>
            <th
              scope="col"
              className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
            >
              Stream
            </th>
            <th
              scope="col"
              className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
            >
              Chapters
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
          {subjects.map((subject) => {
            const streamBadge = getStreamBadge(subject.stream)
            const chaptersCount = (subject as any).chapters_count ?? subject.chapters?.length ?? 0

            return (
              <tr
                key={subject.id}
                onClick={() => handleRowClick(subject.id)}
                className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-6">
                  <div className="flex items-center gap-3">
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {subject.name || 'Unnamed Subject'}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm">
                  <Badge variant={streamBadge.variant} size="sm">
                    {streamBadge.label}
                  </Badge>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600 dark:text-gray-400">
                  {chaptersCount} {chaptersCount === 1 ? 'chapter' : 'chapters'}
                </td>
                <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={(e) => handleEdit(e, subject)}
                      className="text-rafiq-blue-600 dark:text-rafiq-blue-400 hover:text-rafiq-blue-700 dark:hover:text-rafiq-blue-300 p-1.5 rounded-md hover:bg-rafiq-blue-50 dark:hover:bg-rafiq-blue-900/20 transition-colors"
                      title="Edit"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(e, subject)}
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

