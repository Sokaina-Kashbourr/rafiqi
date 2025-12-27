import Modal from '@/components/common/Modal'
import QuizResults from '@/components/quizzes/QuizResults'
import type { Result } from '@/types/quiz.types'
import { routes } from '@/constants/routes'
import { useNavigate } from 'react-router-dom'
import { CheckCircle, ArrowRight } from 'lucide-react'

interface QuizResultsModalProps {
  isOpen: boolean
  onClose: () => void
  result: Result | null
  quizId?: number
}

export default function QuizResultsModal({ isOpen, onClose, result, quizId }: QuizResultsModalProps) {
  const navigate = useNavigate()

  const handleViewDetails = () => {
    if (result?.id) {
      onClose()
      // Navigate to result detail page - it will have its own back button to quizzes
      navigate(routes.student.resultDetail(result.id))
    }
  }

  if (!result) return null

  // Extract details from result - backend returns resultDetails
  const details = (result as any).resultDetails || result.details || []

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Quiz Results" size="lg">
      <div className="space-y-6">
        <QuizResults result={result} details={details} />

        {/* Action Buttons */}
        <div className="flex gap-4 pt-4 border-t border-gray-200 dark:border-gray-800">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-lg font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Close
          </button>
          <button
            onClick={handleViewDetails}
            className="flex-1 px-6 py-3 bg-rafiq-blue-600 dark:bg-rafiq-blue-500 text-white rounded-lg font-medium hover:bg-rafiq-blue-700 dark:hover:bg-rafiq-blue-600 transition-colors flex items-center justify-center gap-2"
          >
            <CheckCircle className="h-5 w-5" />
            View Detailed Results
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </Modal>
  )
}

