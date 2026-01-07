import Modal from '@/components/common/Modal'
import { Button } from '@/components/common'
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
          <Button
            onClick={onClose}
            variant="outline"
            size="md"
            className="flex-1 font-medium"
          >
            Close
          </Button>
          <Button
            onClick={handleViewDetails}
            size="md"
            leftIcon={<CheckCircle className="h-5 w-5" />}
            rightIcon={<ArrowRight className="h-5 w-5" />}
            className="flex-1 font-medium"
          >
            View Detailed Results
          </Button>
        </div>
      </div>
    </Modal>
  )
}

