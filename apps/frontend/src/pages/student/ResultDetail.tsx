import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button, Skeleton } from '@/components/common'
import QuizResults from '@/components/quizzes/QuizResults'
import QuizQuestion from '@/components/quizzes/QuizQuestion'
import { resultService } from '@/services/resultService'
import type { Result, ResultDetail as ResultDetailType } from '@/types/quiz.types'
import { routes } from '@/constants/routes'
import { ChevronLeft, ChevronUp } from 'lucide-react'

export default function ResultDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const resultId = id ? parseInt(id, 10) : null

  const [result, setResult] = useState<Result | null>(null)
  const [details, setDetails] = useState<ResultDetailType[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)

  useEffect(() => {
    const fetchResult = async () => {
      if (!resultId) {
        setError('Invalid result ID')
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        const data = await resultService.getResultById(resultId)
        // Handle both 'details' and 'resultDetails' from backend
        const resultDetails = data.details || (data as any).resultDetails || []
        setDetails(resultDetails)
        
        // Calculate totals if not provided and update result
        if (!data.total_questions || data.correct_answers === undefined) {
          const total = resultDetails.length
          const correct = resultDetails.filter((d: any) => d.is_correct).length
          const updatedResult = {
            ...data,
            total_questions: total,
            correct_answers: correct,
          }
          setResult(updatedResult)
        } else {
          setResult(data)
        }
      } catch (err: any) {
        console.error('Error fetching result:', err)
        setError('Failed to load result. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchResult()
  }, [resultId])

  if (loading) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="w-full max-w-6xl mx-auto">
          {/* Back Button Skeleton */}
          <div className="mb-6">
            <Skeleton variant="rectangle" width="150px" height="40px" />
          </div>

          {/* Results Summary Skeleton */}
          <div className="mb-8 p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
            <div className="space-y-4">
              <Skeleton variant="text" width="200px" height="32px" />
              <div className="grid grid-cols-3 gap-4">
                <Skeleton variant="card" width="100%" height="120px" />
                <Skeleton variant="card" width="100%" height="120px" />
                <Skeleton variant="card" width="100%" height="120px" />
              </div>
            </div>
          </div>

          {/* Review Section Skeleton */}
          <div className="mt-8">
            <Skeleton variant="text" width="250px" height="32px" className="mb-6" />

            {/* Question Navigation Skeleton */}
            <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: 10 }).map((_, index) => (
                  <Skeleton key={index} variant="rectangle" width="40px" height="40px" />
                ))}
              </div>
            </div>

            {/* Question Card Skeleton */}
            <div className="mb-6 p-6 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
              <div className="space-y-4">
                <Skeleton variant="text" width="150px" height="24px" />
                <Skeleton variant="text" width="100%" height="28px" />
                <Skeleton variant="text" width="80%" height="28px" />
                <div className="space-y-3 mt-6">
                  <Skeleton variant="rectangle" width="100%" height="60px" />
                  <Skeleton variant="rectangle" width="100%" height="60px" />
                  <Skeleton variant="rectangle" width="100%" height="60px" />
                  <Skeleton variant="rectangle" width="100%" height="60px" />
                </div>
              </div>
            </div>

            {/* Navigation Buttons Skeleton */}
            <div className="flex items-center justify-between gap-4">
              <Skeleton variant="rectangle" width="120px" height="40px" />
              <Skeleton variant="rectangle" width="120px" height="40px" />
            </div>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (error || !result) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 text-lg">{error || 'Result not found'}</p>
          <Button
            to={routes.student.quizzes}
            variant="yellow"
            leftIcon={<ChevronUp className="h-4 w-4" />}
          >
            Back to Quizzes
          </Button>
        </div>
      </DashboardLayout>
    )
  }

  const currentDetail = details[currentQuestionIndex]
  // Handle question from relationship or question_snapshot
  const currentQuestion = currentDetail?.question || (currentDetail as any)?.question_snapshot

  return (
    <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
      <div className="w-full max-w-6xl mx-auto">
        {/* Back Button */}
        <Button
          to={routes.student.quizzes}
          variant="yellow"
          leftIcon={<ChevronUp className="h-4 w-4" />}
          className="mb-6"
        >
          Back to Quizzes
        </Button>

        {/* Results Summary */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <QuizResults result={result} details={details} />
        </motion.div>

        {/* Questions Review */}
        {details.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Review Your Answers
            </h2>

            {/* Question Navigation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
            >
              <div className="flex flex-wrap gap-2">
                {details.map((detail, index) => {
                  const isCurrent = index === currentQuestionIndex
                  return (
                    <motion.button
                      key={detail.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      onClick={() => setCurrentQuestionIndex(index)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
                        isCurrent
                          ? 'bg-yellow-600 text-white ring-2 ring-yellow-300'
                          : detail.is_correct
                            ? 'bg-green-500 text-white hover:bg-green-600'
                            : 'bg-red-500 text-white hover:bg-red-600'
                      }`}
                    >
                      {index + 1}
                    </motion.button>
                  )
                })}
              </div>
            </motion.div>

            {/* Current Question */}
            <AnimatePresence mode="wait">
            {currentQuestion && currentDetail && (
                <motion.div
                  key={currentQuestionIndex}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="mb-6"
                >
                <QuizQuestion
                  question={currentQuestion}
                  questionNumber={currentQuestionIndex + 1}
                  totalQuestions={details.length}
                  selectedAnswer={currentDetail.student_answer}
                  onAnswerSelect={() => {}} // Disabled in review mode
                  showResult={true}
                  correctAnswer={currentQuestion.correct_option}
                  isCorrect={currentDetail.is_correct}
                />
                </motion.div>
            )}
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between gap-4">
              <Button
                onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentQuestionIndex === 0}
                variant="outline"
                size="md"
                leftIcon={<ChevronLeft className="h-5 w-5" />}
                className="font-medium"
              >
                Previous
              </Button>

              {currentQuestionIndex < details.length - 1 && (
                <Button
                  onClick={() =>
                    setCurrentQuestionIndex((prev) => Math.min(details.length - 1, prev + 1))
                  }
                  size="md"
                  rightIcon={<ChevronLeft className="h-5 w-5 rotate-180" />}
                  className="font-medium"
                >
                  Next
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
