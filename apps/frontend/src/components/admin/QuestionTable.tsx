import { useNavigate } from 'react-router-dom'
import { Edit, Trash2, HelpCircle } from 'lucide-react'
import Badge from '@/components/common/Badge'
import type { QuestionWithChapter } from '@/services/adminQuestionService'

interface QuestionTableProps {
  questions: QuestionWithChapter[]
  onDelete?: (question: QuestionWithChapter) => void
  onEdit?: (question: QuestionWithChapter) => void
  subjectId?: number
  chapterId?: number
}

export default function QuestionTable({ questions, onDelete, onEdit, subjectId, chapterId }: QuestionTableProps) {
  const navigate = useNavigate()

  const handleRowClick = (questionId: number) => {
    if (subjectId && chapterId) {
      navigate(`/admin/subjects/${subjectId}/chapters/${chapterId}/questions/${questionId}/edit`)
    }
  }

  const handleEdit = (e: React.MouseEvent, question: QuestionWithChapter) => {
    e.stopPropagation()
    if (onEdit) {
      onEdit(question)
    } else if (subjectId && chapterId) {
      navigate(`/admin/subjects/${subjectId}/chapters/${chapterId}/questions/${question.id}/edit`)
    }
  }

  const handleDelete = (e: React.MouseEvent, question: QuestionWithChapter) => {
    e.stopPropagation()
    if (onDelete) {
      onDelete(question)
    }
  }

  const getTypeBadge = (type: string) => {
    if (type === 'mcq') {
      return { variant: 'primary' as const, label: 'MCQ' }
    }
    if (type === 'tf') {
      return { variant: 'warning' as const, label: 'T/F' }
    }
    return { variant: 'gray' as const, label: type.toUpperCase() }
  }

  const getLevelBadge = (level: string) => {
    if (level === 'hard') {
      return { variant: 'error' as const, label: 'Hard' }
    }
    return { variant: 'success' as const, label: 'Medium' }
  }

  if (questions.length === 0) {
    return (
      <div className="text-center py-12">
        <HelpCircle className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
        <p className="text-gray-500 dark:text-gray-400">No questions found</p>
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
              Question
            </th>
            <th
              scope="col"
              className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
            >
              Type
            </th>
            <th
              scope="col"
              className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
            >
              Level
            </th>
            <th
              scope="col"
              className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
            >
              Options
            </th>
            <th
              scope="col"
              className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
            >
              Correct Answer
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
          {questions.map((question) => {
            const typeBadge = getTypeBadge(question.question_type)
            const levelBadge = getLevelBadge(question.level)
            
            // Parse options correctly - handle both array and JSON string formats
            let options: string[] = []
            try {
              if (Array.isArray(question.options)) {
                options = question.options
              } else if (typeof question.options === 'string') {
                // Try to parse as JSON
                let parsed: any = JSON.parse(question.options)
                
                // Handle double-encoded JSON (if parsed result is still a string)
                if (typeof parsed === 'string') {
                  try {
                    parsed = JSON.parse(parsed)
                  } catch {
                    // If second parse fails, treat as single string option
                    options = [parsed]
                  }
                }
                
                // Only set options if we have a valid array
                if (Array.isArray(parsed)) {
                  options = parsed
                } else if (typeof parsed === 'string' && options.length === 0) {
                  // If we still have a string and no options set, default to empty
                  options = []
                }
              }
            } catch (error) {
              // If parsing fails, default to empty array
              console.warn('Failed to parse options for question', question.id, error)
              options = []
            }

            return (
              <tr
                key={question.id}
                onClick={() => handleRowClick(question.id)}
                className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <td className="py-4 pl-4 pr-3 text-sm sm:pl-6">
                  <div className="max-w-md">
                    <span className="text-gray-900 dark:text-gray-100">
                      {question.question_text}
                    </span>
                  </div>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm">
                  <Badge variant={typeBadge.variant} size="sm">
                    {typeBadge.label}
                  </Badge>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm">
                  <Badge variant={levelBadge.variant} size="sm">
                    {levelBadge.label}
                  </Badge>
                </td>
                <td className="px-3 py-4 text-sm text-gray-600 dark:text-gray-400">
                  {Array.isArray(options) ? options.length : 0} {Array.isArray(options) && options.length === 1 ? 'option' : 'options'}
                </td>
                <td className="px-3 py-4 text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-medium text-rafiq-green-600 dark:text-rafiq-green-400">
                    {question.correct_option}
                  </span>
                </td>
                <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={(e) => handleEdit(e, question)}
                      className="text-rafiq-blue-600 dark:text-rafiq-blue-400 hover:text-rafiq-blue-700 dark:hover:text-rafiq-blue-300 p-1.5 rounded-md hover:bg-rafiq-blue-50 dark:hover:bg-rafiq-blue-900/20 transition-colors"
                      title="Edit"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(e, question)}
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

