import { useState, useEffect, useRef } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button, Modal, Skeleton } from '@/components/common'
import QuizFormModal from '@/components/quizzes/QuizFormModal'
import { resultService } from '@/services/resultService'
import { routes } from '@/constants/routes'
import type { Result } from '@/types/quiz.types'
import { HelpCircle, Plus, Clock, Award, BookOpen, CheckCircle2, XCircle, ArrowRight, Calendar } from 'lucide-react'

export default function StudentQuizzes() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [results, setResults] = useState<Result[]>([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const location = useLocation()
  const hasFetchedRef = useRef(false)

  const fetchResults = async () => {
    try {
      setLoading(true)
      const data = await resultService.getAllResults()
      
      // Process results to ensure data structure is correct
      const processedResults = data.map((result: any) => {
        // Extract resultDetails from various possible locations
        const resultDetails = result.resultDetails || result.details || []
        
        // Calculate totals - prefer backend computed fields, fallback to calculation
        const totalQuestions = result.total_questions !== undefined && result.total_questions !== null
          ? result.total_questions
          : (Array.isArray(resultDetails) ? resultDetails.length : 0)
        
        const correctAnswers = result.correct_answers !== undefined && result.correct_answers !== null
          ? result.correct_answers
          : (result.score !== undefined && result.score !== null
            ? result.score
            : (Array.isArray(resultDetails) && resultDetails.length > 0
              ? resultDetails.filter((d: any) => d?.is_correct === true).length
              : 0))
        
        return {
          ...result,
          total_questions: totalQuestions,
          correct_answers: correctAnswers,
          details: Array.isArray(resultDetails) ? resultDetails : [],
        }
      })
      
      setResults(processedResults)
    } catch (err) {
      console.error('Error fetching quiz results:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (hasFetchedRef.current) return
    hasFetchedRef.current = true
    fetchResults()
  }, [])

  // Scroll to results section when navigated with hash
  useEffect(() => {
    if (location.hash === '#results') {
      const el = document.getElementById('results')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }, [location.hash])

  // Refresh results when modal closes (in case a new quiz was created)
  const handleModalClose = () => {
    setIsModalOpen(false)
    // Refresh results after a short delay to allow quiz creation to complete
    setTimeout(() => {
      // Force refresh to bypass cache after creating a new quiz
      resultService
        .getAllResults(true)
        .then((data) => {
          const processedResults = data.map((result: any) => {
            const resultDetails = result.resultDetails || result.details || []
            const totalQuestions =
              result.total_questions !== undefined && result.total_questions !== null
                ? result.total_questions
                : Array.isArray(resultDetails)
                  ? resultDetails.length
                  : 0

            const correctAnswers =
              result.correct_answers !== undefined && result.correct_answers !== null
                ? result.correct_answers
                : result.score !== undefined && result.score !== null
                  ? result.score
                  : Array.isArray(resultDetails) && resultDetails.length > 0
                    ? resultDetails.filter((d: any) => d?.is_correct === true).length
                    : 0

            return {
              ...result,
              total_questions: totalQuestions,
              correct_answers: correctAnswers,
              details: Array.isArray(resultDetails) ? resultDetails : [],
            }
          })

          setResults(processedResults)
        })
        .catch((err) => {
          console.error('Error refreshing quiz results:', err)
        })
    }, 1000)
  }

  return (
    <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
      <div className="w-full max-w-6xl mx-auto">
        {/* Take Quiz Section */}
        <div className="mb-8">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-200 dark:border-yellow-800 rounded-xl p-8 shadow-lg">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 bg-yellow-100 dark:bg-yellow-800/30 rounded-lg">
                    <HelpCircle className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Ready to Test Your Knowledge?</h2>
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-lg mb-4">
                  Create a customized quiz by selecting chapters, difficulty level, and number of
                  questions. Practice makes perfect!
                </p>
                <div className="flex flex-wrap gap-4 text-gray-600 dark:text-gray-400 text-sm">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    <span>Select Multiple Chapters</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>60 Minutes Timer</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4" />
                    <span>Instant Results</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-8 py-4 bg-yellow-600 dark:bg-yellow-500 text-white rounded-lg font-semibold text-lg hover:bg-yellow-700 dark:hover:bg-yellow-600 shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                <Plus className="h-5 w-5" />
                Take Quiz
              </button>
            </div>
          </div>
        </div>

        {/* Quiz Instructions/Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
            <div className="p-3 bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20 rounded-lg w-fit mb-4">
              <BookOpen className="h-6 w-6 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Choose Chapters
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Select one or more chapters from your subjects to customize your quiz content.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
            <div className="p-3 bg-rafiq-green-50 dark:bg-rafiq-green-900/20 rounded-lg w-fit mb-4">
              <Clock className="h-6 w-6 text-rafiq-green-600 dark:text-rafiq-green-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              Set Difficulty
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Choose between medium or hard difficulty levels to match your current knowledge.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
            <div className="p-3 bg-rafiq-yellow-50 dark:bg-rafiq-yellow-900/20 rounded-lg w-fit mb-4">
              <Award className="h-6 w-6 text-rafiq-yellow-600 dark:text-rafiq-yellow-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
              View Results
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Get instant feedback with detailed results showing correct and incorrect answers.
            </p>
          </div>
        </div>

        {/* Recent Quizzes Section */}
        <div
          id="results"
          className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Recent Quizzes
          </h3>
          
          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="rounded-lg border-2 p-4 bg-gray-50 dark:bg-gray-800"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Skeleton variant="rectangle" width="60px" height="32px" />
                        <div className="flex-1">
                          <Skeleton variant="text" width="150px" height="20px" className="mb-1" />
                          <div className="flex items-center gap-4">
                            <Skeleton variant="text" width="80px" height="16px" />
                            <Skeleton variant="text" width="80px" height="16px" />
                            <Skeleton variant="text" width="60px" height="16px" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <Skeleton variant="rectangle" width="120px" height="36px" />
                  </div>
                </div>
              ))}
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">
                No quiz history yet. Start your first quiz to see your progress here!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {results.slice(0, 5).map((result) => {
                // Use pre-processed values from fetchResults
                const totalQuestions = result.total_questions || 0
                const correctAnswers = result.correct_answers ?? result.score ?? 0
                const percentage = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0
                const date = result.completed_at || result.created_at
                const formattedDate = date ? new Date(date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                }) : 'N/A'

                const getScoreColor = () => {
                  if (percentage >= 80) return 'text-green-600 dark:text-green-400'
                  if (percentage >= 60) return 'text-yellow-600 dark:text-yellow-400'
                  return 'text-red-600 dark:text-red-400'
                }

                const getScoreBgColor = () => {
                  if (percentage >= 80) return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                  if (percentage >= 60) return 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'
                  return 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                }

                return (
                  <div
                    key={result.id}
                    onClick={() => navigate(routes.student.resultDetail(result.id))}
                    className={`rounded-lg border-2 p-4 cursor-pointer transition-all hover:shadow-md ${getScoreBgColor()}`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`text-2xl font-bold ${getScoreColor()}`}>
                            {percentage}%
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-1">
                              <Calendar className="h-4 w-4" />
                              <span>{formattedDate}</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
                                <CheckCircle2 className="h-4 w-4" />
                                <span>{correctAnswers} correct</span>
                              </div>
                              <div className="flex items-center gap-1 text-red-600 dark:text-red-400">
                                <XCircle className="h-4 w-4" />
                                <span>{totalQuestions - correctAnswers} incorrect</span>
                              </div>
                              <span className="text-gray-500 dark:text-gray-400">
                                {totalQuestions} total
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <Button
                        onClick={(e) => {
                          e.stopPropagation()
                          navigate(routes.student.resultDetail(result.id))
                        }}
                        rightIcon={<ArrowRight className="h-4 w-4" />}
                        size="sm"
                        className="font-medium"
                      >
                        View Details
                      </Button>
                    </div>
                  </div>
                )
              })}
              
            </div>
          )}
        </div>

        {/* Quiz Form Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={handleModalClose}
          title="Create New Quiz"
          size="lg"
        >
          <QuizFormModal isOpen={isModalOpen} onClose={handleModalClose} />
        </Modal>
      </div>
    </DashboardLayout>
  )
}

