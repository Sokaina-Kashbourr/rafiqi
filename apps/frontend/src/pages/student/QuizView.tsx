import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import QuizTimer from '@/components/quizzes/QuizTimer'
import QuizQuestion from '@/components/quizzes/QuizQuestion'
import QuizResultsModal from '@/components/quizzes/QuizResultsModal'
import { useQuizzes } from '@/hooks/useQuizzes'
import { quizService } from '@/services/quizService'
import type { Question, QuizAnswer, Result } from '@/types'
import { routes } from '@/constants/routes'
import { ChevronLeft, ChevronRight, CheckCircle, AlertTriangle } from 'lucide-react'

export default function QuizView() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { submitQuiz, loading: submitting } = useQuizzes()

  const quizId = id ? parseInt(id, 10) : null
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [timeUp, setTimeUp] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showResultsModal, setShowResultsModal] = useState(false)
  const [quizResult, setQuizResult] = useState<Result | null>(null)

  // Quiz duration in minutes (default 60 minutes)
  const QUIZ_DURATION = 60

  useEffect(() => {
    const fetchQuiz = async () => {
      if (!quizId) {
        setError('Invalid quiz ID')
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        // Since we generate quiz and get questions immediately, we need to store them
        // For now, we'll fetch the quiz data from the response
        // In a real app, you might want to store quiz data in state management or localStorage
        const quizData = sessionStorage.getItem(`quiz_${quizId}`)
        if (quizData) {
          const parsed = JSON.parse(quizData)
          setQuestions(parsed.questions || [])
        } else {
          // If quiz data is not in session storage, redirect to create
          navigate(routes.student.quizCreate)
        }
      } catch (err: any) {
        console.error('Error fetching quiz:', err)
        setError('Failed to load quiz. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchQuiz()
  }, [quizId, navigate])

  const handleAnswerSelect = (answer: string) => {
    const currentQuestion = questions[currentQuestionIndex]
    if (currentQuestion) {
      setAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: answer,
      }))
    }
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1)
    }
  }

  const handleTimeUp = () => {
    setTimeUp(true)
    handleSubmit(true)
  }

  const handleSubmit = async (autoSubmit = false) => {
    if (isSubmitting || submitting) return

    const currentQuestion = questions[currentQuestionIndex]
    const unansweredCount = questions.filter((q) => !answers[q.id]).length

    if (!autoSubmit && unansweredCount > 0) {
      const confirmMessage = `You have ${unansweredCount} unanswered question(s). Are you sure you want to submit?`
      if (!window.confirm(confirmMessage)) {
        return
      }
    }

    try {
      setIsSubmitting(true)

      const submitAnswers: QuizAnswer[] = Object.entries(answers).map(([questionId, answer]) => ({
        question_id: parseInt(questionId, 10),
        answer,
      }))

      // Add empty answers for unanswered questions
      questions.forEach((q) => {
        if (!answers[q.id]) {
          submitAnswers.push({
            question_id: q.id,
            answer: '',
          })
        }
      })

      const result = await submitQuiz(quizId!, { answers: submitAnswers })
      
      // Extract result details from backend response
      const resultDetails = (result as any)?.resultDetails || (result as any)?.details || []
      
      // Calculate totals from the actual result data
      const totalQuestions = resultDetails.length || questions.length
      const correctAnswers = (result as any)?.score ?? resultDetails.filter((d: any) => d?.is_correct).length
      
      // Process result to ensure it has the correct structure
      const processedResult: Result = {
        id: (result as any)?.id || quizId!,
        quiz_id: (result as any)?.quiz_id || quizId!,
        student_id: (result as any)?.student_id || 0,
        score: correctAnswers,
        total_questions: totalQuestions,
        correct_answers: correctAnswers,
        details: resultDetails,
        created_at: (result as any)?.created_at || new Date().toISOString(),
      }
      
      setQuizResult(processedResult)
      
      // Clear quiz data from session storage
      sessionStorage.removeItem(`quiz_${quizId}`)
      
      // Show results in modal instead of navigating
      setShowResultsModal(true)
    } catch (err: any) {
      console.error('Error submitting quiz:', err)
      const errorMessage = err?.response?.data?.message || err?.message || 'Failed to submit quiz. Please try again.'
      setError(errorMessage)
      setIsSubmitting(false)
      
      // Show more detailed error in console for debugging
      if (err?.response) {
        console.error('API Error Response:', err.response.data)
        console.error('API Error Status:', err.response.status)
      }
    }
  }

  const handleQuestionNav = (index: number) => {
    setCurrentQuestionIndex(index)
  }

  if (loading) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500 dark:text-gray-400">Loading quiz...</p>
        </div>
      </DashboardLayout>
    )
  }

  if (error || questions.length === 0) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="text-center py-12">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400 text-lg">{error || 'Quiz not found'}</p>
          <button
            onClick={() => navigate(routes.student.quizCreate)}
            className="mt-4 px-6 py-2 bg-rafiq-blue-600 text-white rounded-lg hover:bg-rafiq-blue-700 transition-colors"
          >
            Create New Quiz
          </button>
        </div>
      </DashboardLayout>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const selectedAnswer = currentQuestion ? answers[currentQuestion.id] || null : null
  const answeredCount = Object.keys(answers).length
  const progress = (answeredCount / questions.length) * 100

  return (
    <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
      <div className="w-full max-w-6xl mx-auto">
        {/* Header with Timer and Progress */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Quiz
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              <span>
                Question {currentQuestionIndex + 1} of {questions.length}
              </span>
              <span>•</span>
              <span>{answeredCount} answered</span>
            </div>
          </div>
          <QuizTimer duration={QUIZ_DURATION} onTimeUp={handleTimeUp} />
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-rafiq-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Navigation (Mini Map) */}
        <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div className="flex flex-wrap gap-2">
            {questions.map((question, index) => {
              const isAnswered = !!answers[question.id]
              const isCurrent = index === currentQuestionIndex
              return (
                <button
                  key={question.id}
                  onClick={() => handleQuestionNav(index)}
                  className={`w-10 h-10 rounded-lg text-sm font-medium transition-all ${
                    isCurrent
                      ? 'bg-rafiq-blue-600 text-white ring-2 ring-rafiq-blue-300'
                      : isAnswered
                        ? 'bg-green-500 text-white hover:bg-green-600'
                        : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:border-rafiq-blue-400'
                  }`}
                >
                  {index + 1}
                </button>
              )
            })}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
          </div>
        )}

        {/* Current Question */}
        {currentQuestion && (
          <div className="mb-6">
            <QuizQuestion
              question={currentQuestion}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={questions.length}
              selectedAnswer={selectedAnswer}
              onAnswerSelect={handleAnswerSelect}
            />
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-lg font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-5 w-5" />
            Previous
          </button>

          <div className="flex gap-4">
            {currentQuestionIndex < questions.length - 1 ? (
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-3 bg-rafiq-blue-600 dark:bg-rafiq-blue-500 text-white rounded-lg font-medium hover:bg-rafiq-blue-700 dark:hover:bg-rafiq-blue-600 transition-colors"
              >
                Next
                <ChevronRight className="h-5 w-5" />
              </button>
            ) : (
              <button
                onClick={() => handleSubmit(false)}
                disabled={isSubmitting || submitting || timeUp}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 dark:bg-green-500 text-white rounded-lg font-medium hover:bg-green-700 dark:hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting || submitting ? (
                  'Submitting...'
                ) : (
                  <>
                    <CheckCircle className="h-5 w-5" />
                    Submit Quiz
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Submit Button (Always visible at bottom) */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
          <button
            onClick={() => handleSubmit(false)}
            disabled={isSubmitting || submitting || timeUp}
            className="w-full px-6 py-3 bg-green-600 dark:bg-green-500 text-white rounded-lg font-medium hover:bg-green-700 dark:hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting || submitting ? (
              'Submitting Quiz...'
            ) : (
              <>
                <CheckCircle className="h-5 w-5 inline-block mr-2" />
                Submit Quiz Now
              </>
            )}
          </button>
        </div>
      </div>

      {/* Results Modal */}
      {quizResult && (
        <QuizResultsModal
          isOpen={showResultsModal}
          onClose={() => {
            setShowResultsModal(false)
            // Navigate back to quizzes page after closing
            navigate(routes.student.quizCreate)
          }}
          result={quizResult}
          quizId={quizId || undefined}
        />
      )}
    </DashboardLayout>
  )
}
