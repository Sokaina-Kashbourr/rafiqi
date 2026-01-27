import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button, Modal, Skeleton } from '@/components/common'
import NotFound from '@/pages/NotFound'
import QuizTimer from '@/components/quizzes/QuizTimer'
import QuizQuestion from '@/components/quizzes/QuizQuestion'
import QuizResultsModal from '@/components/quizzes/QuizResultsModal'
import { useQuizzes } from '@/hooks/useQuizzes'
import { quizService } from '@/services/quizService'
import type { Question, QuizAnswer, Result } from '@/types'
import { routes } from '@/constants/routes'
import { ChevronLeft, ChevronRight, CheckCircle, X } from 'lucide-react'

export default function QuizView() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const location = useLocation()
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
  const [quizCreatedAt, setQuizCreatedAt] = useState<string | null>(null)
  const [showQuitModal, setShowQuitModal] = useState(false)
  const [isQuitting, setIsQuitting] = useState(false)
  const [shouldBlockNavigation, setShouldBlockNavigation] = useState(true)
  const [pendingNavigation, setPendingNavigation] = useState<string | null>(null)
  const lastFetchedIdRef = useRef<number | null>(null)

  // Listen for quit modal requests from navigation attempts
  useEffect(() => {
    const handleShowQuitModal = (event: CustomEvent) => {
      const targetPath = (event.detail as { targetPath?: string })?.targetPath
      if (targetPath) {
        setPendingNavigation(targetPath)
      }
      setShowQuitModal(true)
    }

    window.addEventListener('show-quit-modal', handleShowQuitModal as EventListener)
    return () => {
      window.removeEventListener('show-quit-modal', handleShowQuitModal as EventListener)
    }
  }, [])

  // Quiz duration in minutes (default 60 minutes)
  const QUIZ_DURATION = 60


  // Intercept browser back/forward buttons
  useEffect(() => {
    if (!shouldBlockNavigation || !quizId) return

    const handlePopState = () => {
      if (shouldBlockNavigation) {
        setShowQuitModal(true)
        // Push current state back to prevent navigation
        window.history.pushState(null, '', location.pathname)
      }
    }

    // Add a state to detect back button
    window.history.pushState(null, '', location.pathname)
    window.addEventListener('popstate', handlePopState)

    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [shouldBlockNavigation, quizId, location.pathname])

  // Handle browser close/refresh
  useEffect(() => {
    if (!shouldBlockNavigation) return

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = 'Are you sure you want to quit the quiz? Your progress will not be saved.'
      return e.returnValue
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [shouldBlockNavigation])

  // Handle quit quiz
  const handleQuitQuiz = async () => {
    if (!quizId || isQuitting) return

    try {
      setIsQuitting(true)
      await quizService.deleteQuiz(quizId)
      
      // Clear quiz data from session storage
      sessionStorage.removeItem(`quiz_${quizId}`)
      
      // Allow navigation
      setShouldBlockNavigation(false)
      
      // Navigate to the intended destination or quizzes page
      if (pendingNavigation) {
        // Use setTimeout to ensure navigation blocking is fully disabled
        setTimeout(() => {
          navigate(pendingNavigation)
          setPendingNavigation(null)
        }, 0)
      } else {
        navigate(routes.student.quizzes)
      }
    } catch (err: any) {
      console.error('Error quitting quiz:', err)
      setError(err?.response?.data?.message || 'Failed to quit quiz. Please try again.')
      setIsQuitting(false)
    }
  }

  // Handle quit confirmation
  const handleQuitConfirm = () => {
    setShowQuitModal(false)
    handleQuitQuiz()
  }

  // Handle quit cancel
  const handleQuitCancel = () => {
    setShowQuitModal(false)
    setPendingNavigation(null)
    // Ensure we're still on the quiz page
    if (location.pathname !== `/student/quizzes/${quizId}`) {
      window.history.pushState(null, '', `/student/quizzes/${quizId}`)
    }
  }

  useEffect(() => {
    if (!quizId) {
      setError('Invalid quiz ID')
      setLoading(false)
      return
    }

    // Only fetch if ID changed
    if (lastFetchedIdRef.current === quizId) return
    lastFetchedIdRef.current = quizId

    const fetchQuiz = async () => {
      try {
        setLoading(true)
        
        // Always fetch from backend API first (primary source of truth)
        try {
          const quizResponse = await quizService.getQuizById(quizId)
          
          // Check if quiz is already submitted
          if (quizResponse.status === 'submitted') {
            setError('This quiz has already been submitted. You cannot access it anymore.')
            setTimeout(() => {
              navigate(routes.student.quizzes)
            }, 10000)
            return
          }

          // Quiz is valid and in progress, use questions from API
          if (quizResponse.questions && quizResponse.questions.length > 0) {
            setQuestions(quizResponse.questions)
            // Store created_at for timer calculation
            if (quizResponse.created_at) {
              setQuizCreatedAt(quizResponse.created_at)
            }
            
            // Check if quiz time has already expired
            if (quizResponse.created_at) {
              const createdAt = new Date(quizResponse.created_at).getTime()
              const now = Date.now()
              const elapsed = (now - createdAt) / 1000 / 60 // elapsed minutes
              
              if (elapsed >= QUIZ_DURATION) {
                // Time has expired, auto-submit
                setTimeUp(true)
                setError('Quiz time has expired. Auto-submitting...')
                // Auto-submit will be handled by useEffect
                return
              }
            }
            
            // Update sessionStorage as cache (optional, for offline support)
            sessionStorage.setItem(
              `quiz_${quizId}`,
              JSON.stringify({
                questions: quizResponse.questions,
                quiz_id: quizResponse.quiz_id,
                requested: quizResponse.requested,
                count: quizResponse.count,
                created_at: quizResponse.created_at,
              })
            )
          } else {
            // No questions found in database
            setError('Quiz questions not found. Please create a new quiz.')
            setTimeout(() => {
              navigate(routes.student.quizzes)
            }, 10000)
            return
          }
        } catch (apiError: any) {
          // Handle API errors (404, 403, etc.)
          if (apiError.response?.status === 404) {
            setError('not_found') // Use special flag for not found
            setLoading(false) // Stop loading immediately
            setTimeout(() => {
              navigate(routes.student.quizzes)
            }, 10000)
            return
          } else if (apiError.response?.status === 403) {
            const errorMessage = apiError.response?.data?.message || 'This quiz has already been submitted.'
            setError(errorMessage.includes('submitted') ? errorMessage : 'unauthorized') // Use special flag for unauthorized
            setLoading(false) // Stop loading immediately
            setTimeout(() => {
              navigate(routes.student.quizzes)
            }, 10000)
            return
          } else {
            // Network error or other issues - try sessionStorage as last resort
            console.warn('API call failed, trying sessionStorage fallback:', apiError)
        const quizData = sessionStorage.getItem(`quiz_${quizId}`)
        if (quizData) {
              try {
          const parsed = JSON.parse(quizData)
                if (parsed.questions && parsed.questions.length > 0) {
                  setQuestions(parsed.questions)
                  // Show warning that we're using cached data
                  console.warn('Using cached quiz data from sessionStorage')
                } else {
                  setError('Failed to load quiz. Please try again or create a new quiz.')
                }
              } catch (parseError) {
                setError('Failed to load quiz. Please try again or create a new quiz.')
              }
        } else {
              setError('Failed to load quiz. Please check your connection and try again.')
            }
          }
        }
      } catch (err: any) {
        console.error('Error fetching quiz:', err)
        setError('Failed to load quiz. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchQuiz()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizId])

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

  // Auto-submit when time expires
  useEffect(() => {
    if (timeUp && !isSubmitting && !showResultsModal && questions.length > 0) {
      const autoSubmit = async () => {
        await handleSubmit(true)
      }
      autoSubmit()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeUp, isSubmitting, showResultsModal, questions.length])

  // Periodic check for expiration (every 10 seconds)
  useEffect(() => {
    if (!quizCreatedAt || questions.length === 0 || timeUp || isSubmitting) return

    const checkExpiration = () => {
      const createdAt = new Date(quizCreatedAt).getTime()
      const now = Date.now()
      const elapsed = (now - createdAt) / 1000 / 60 // elapsed minutes
      
      if (elapsed >= QUIZ_DURATION && !timeUp) {
        setTimeUp(true)
      }
    }

    // Check immediately
    checkExpiration()

    // Check every 10 seconds
    const interval = setInterval(checkExpiration, 10000)

    return () => clearInterval(interval)
  }, [quizCreatedAt, questions.length, timeUp, isSubmitting, QUIZ_DURATION])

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
      
      // Disable navigation blocking after successful submission
      setShouldBlockNavigation(false)
      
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
        <div className="w-full max-w-6xl mx-auto">
          {/* Header Skeleton */}
          <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              <Skeleton variant="text" width="150px" height="32px" className="mb-2" />
              <div className="flex items-center gap-4">
                <Skeleton variant="text" width="120px" height="20px" />
                <Skeleton variant="text" width="100px" height="20px" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Skeleton variant="rectangle" width="120px" height="40px" />
              <Skeleton variant="rectangle" width="100px" height="40px" />
            </div>
          </div>

          {/* Progress Bar Skeleton */}
          <div className="mb-6">
            <Skeleton variant="rectangle" width="100%" height="8px" />
          </div>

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

          {/* Submit Button Skeleton */}
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
            <Skeleton variant="rectangle" width="100%" height="48px" />
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (error || questions.length === 0) {
    const isNotFound = error === 'not_found' || error?.includes('not found')
    const isUnauthorized = error === 'unauthorized' || error?.includes('already been submitted')
    
    // Determine title and message based on error type
    let title = 'Quiz Not Found'
    let message = 'The quiz you are looking for does not exist.'
    
    if (isUnauthorized) {
      if (error?.includes('already been submitted')) {
        title = 'Quiz Already Submitted'
        message = 'This quiz has already been completed and cannot be accessed anymore.'
      } else {
        title = 'Access Denied'
        message = 'You do not have permission to access this quiz.'
      }
    } else if (isNotFound) {
      title = 'Quiz Not Found'
      message = 'The quiz you are looking for does not exist or has been removed.'
    } else if (error) {
      title = 'Error Loading Quiz'
      message = error
    }
    
    return (
      <NotFound
        title={title}
        message={message}
        backTo={routes.student.quizzes}
        backLabel="Back to Quizzes"
        useUnauthorizedAnimation={isUnauthorized}
      />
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
          <div className="flex items-center gap-3">
            <QuizTimer 
              duration={QUIZ_DURATION} 
              startTime={quizCreatedAt}
              onTimeUp={handleTimeUp} 
            />
            <Button
              onClick={() => setShowQuitModal(true)}
              variant="danger"
              leftIcon={<X className="h-4 w-4" />}
              disabled={isSubmitting || submitting || timeUp || isQuitting}
              className="font-medium px-4 py-2 h-auto"
            >
              Quit Quiz
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-yellow-600 dark:bg-yellow-500 h-2 rounded-full transition-all duration-300"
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
                      ? 'bg-yellow-600 dark:bg-yellow-500 text-white ring-2 ring-yellow-300 dark:ring-yellow-400'
                      : isAnswered
                        ? 'bg-green-500 text-white hover:bg-green-600'
                        : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:border-yellow-400'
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
          <Button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            variant="outline"
            leftIcon={<ChevronLeft className="h-5 w-5" />}
            className="font-medium"
          >
            Previous
          </Button>

          <div className="flex gap-4">
            {currentQuestionIndex < questions.length - 1 ? (
              <Button
                onClick={handleNext}
                rightIcon={<ChevronRight className="h-5 w-5" />}
                className="font-medium"
              >
                Next
              </Button>
            ) : (
              <Button
                onClick={() => handleSubmit(false)}
                disabled={isSubmitting || submitting || timeUp}
                variant="success"
                leftIcon={<CheckCircle className="h-5 w-5" />}
                isLoading={isSubmitting || submitting}
                className="font-medium"
              >
                    Submit Quiz
              </Button>
            )}
          </div>
        </div>

        {/* Submit Button (Always visible at bottom) */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
          <Button
            onClick={() => handleSubmit(false)}
            disabled={isSubmitting || submitting || timeUp}
            variant="success"
            leftIcon={<CheckCircle className="h-5 w-5" />}
            isLoading={isSubmitting || submitting}
            className="w-full font-medium"
          >
            {isSubmitting || submitting ? 'Submitting Quiz...' : 'Submit Quiz Now'}
          </Button>
        </div>
      </div>

      {/* Results Modal */}
      {quizResult && (
        <QuizResultsModal
          isOpen={showResultsModal}
          onClose={() => {
            setShowResultsModal(false)
            // Allow navigation after results are shown
            setShouldBlockNavigation(false)
            // Navigate back to quizzes page after closing
            navigate(routes.student.quizzes)
          }}
          result={quizResult}
          quizId={quizId || undefined}
        />
      )}

      {/* Quit Quiz Confirmation Modal */}
      <Modal
        isOpen={showQuitModal}
        onClose={handleQuitCancel}
        title="Quit Quiz?"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-700 dark:text-gray-300">
            Are you sure you want to quit this quiz? Your progress will not be saved and the quiz will be removed.
          </p>
          <div className="flex justify-end gap-3">
            <Button
              onClick={handleQuitCancel}
              variant="outline"
              disabled={isQuitting}
            >
              Cancel
            </Button>
            <Button
              onClick={handleQuitConfirm}
              variant="danger"
              isLoading={isQuitting}
              disabled={isQuitting}
            >
              {isQuitting ? 'Quitting...' : 'Quit Quiz'}
            </Button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  )
}
