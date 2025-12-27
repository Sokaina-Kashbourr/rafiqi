import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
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
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500 dark:text-gray-400">Loading results...</p>
        </div>
      </DashboardLayout>
    )
  }

  if (error || !result) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400 text-lg">{error || 'Result not found'}</p>
          <Link
            to={routes.student.quizCreate}
            className="mt-4 inline-block px-6 py-2 bg-rafiq-blue-600 text-white rounded-lg hover:bg-rafiq-blue-700 transition-colors"
          >
            Back to Quizzes
          </Link>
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
        <Link
          to={routes.student.quizCreate}
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-6 transition-colors"
        >
          <ChevronUp className="h-4 w-4" />
          Back to Quizzes
        </Link>

        {/* Results Summary */}
        <div className="mb-8">
          <QuizResults result={result} details={details} />
        </div>

        {/* Questions Review */}
        {details.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Review Your Answers
            </h2>

            {/* Question Navigation */}
            <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex flex-wrap gap-2">
                {details.map((detail, index) => {
                  const isCurrent = index === currentQuestionIndex
                  return (
                    <button
                      key={detail.id}
                      onClick={() => setCurrentQuestionIndex(index)}
                      className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
                        isCurrent
                          ? 'bg-rafiq-blue-600 text-white ring-2 ring-rafiq-blue-300'
                          : detail.is_correct
                            ? 'bg-green-500 text-white hover:bg-green-600'
                            : 'bg-red-500 text-white hover:bg-red-600'
                      }`}
                    >
                      {index + 1}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Current Question */}
            {currentQuestion && currentDetail && (
              <div className="mb-6">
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
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentQuestionIndex === 0}
                className="flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-lg font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-5 w-5" />
                Previous
              </button>

              {currentQuestionIndex < details.length - 1 && (
                <button
                  onClick={() =>
                    setCurrentQuestionIndex((prev) => Math.min(details.length - 1, prev + 1))
                  }
                  className="flex items-center gap-2 px-6 py-3 bg-rafiq-blue-600 dark:bg-rafiq-blue-500 text-white rounded-lg font-medium hover:bg-rafiq-blue-700 dark:hover:bg-rafiq-blue-600 transition-colors"
                >
                  Next
                  <ChevronLeft className="h-5 w-5 rotate-180" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
