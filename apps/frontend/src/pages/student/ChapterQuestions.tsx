import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { chapterService } from '@/services/chapterService'
import type { Chapter, Question } from '@/types'
import { ArrowLeft, HelpCircle } from 'lucide-react'

export default function ChapterQuestions() {
  const { id } = useParams<{ id: string }>()
  const chapterId = id ? parseInt(id, 10) : null

  const [chapter, setChapter] = useState<Chapter | null>(null)
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchChapter = async () => {
      if (!chapterId) return

      try {
        setLoading(true)
        const data = await chapterService.getChapterById(chapterId)
        setChapter(data)
        
        // Normalize questions options to ensure they're always arrays
        const normalizedQuestions = (data.questions || []).map((question: Question) => {
          let options: string[] = []
          if (question.options) {
            if (Array.isArray(question.options)) {
              options = question.options
            } else if (typeof question.options === 'string') {
              try {
                const parsed = JSON.parse(question.options)
                options = Array.isArray(parsed) ? parsed : []
              } catch {
                options = []
              }
            }
          }
          
          return {
            ...question,
            options: options
          }
        })
        
        setQuestions(normalizedQuestions)
      } catch (err) {
        console.error('Error fetching chapter:', err)
        setError('Failed to load questions. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchChapter()
  }, [chapterId])

  if (loading) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500 dark:text-gray-400">Loading questions...</p>
        </div>
      </DashboardLayout>
    )
  }

  if (error || !chapter) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">{error || 'Chapter not found'}</p>
          <Link
            to="/student/subjects"
            className="mt-4 inline-block px-6 py-2 bg-rafiq-blue-600 text-white rounded-lg hover:bg-rafiq-blue-700 transition-colors"
          >
            Back to Subjects
          </Link>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
      <div className="w-full max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          to={`/student/chapters/${chapterId}`}
          className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Chapter
        </Link>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-gray-900 dark:text-gray-100 mb-2">
            {chapter.name} - Questions
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Review all questions for this chapter
          </p>
        </div>

        {/* Questions List */}
        {questions.length > 0 ? (
          <div className="space-y-6">
            {questions.map((question, index) => (
              <div
                key={question.id}
                className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20 rounded-lg">
                      <HelpCircle className="h-5 w-5 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        Question {index + 1} of {questions.length}
                      </div>
                      <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                        {question.level.charAt(0).toUpperCase() + question.level.slice(1)} •{' '}
                        {question.question_type.toUpperCase()}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      question.level === 'hard'
                        ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
                        : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300'
                    }`}
                  >
                    {question.level}
                  </span>
                </div>

                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  {question.question_text}
                </h2>

                <div className="space-y-2">
                  {Array.isArray(question.options) && question.options.length > 0 ? (
                    question.options.map((option, optIndex) => (
                    <div
                      key={optIndex}
                      className={`p-3 rounded-lg border-2 ${
                        option === question.correct_option
                          ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                          : 'border-gray-200 dark:border-gray-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                            option === question.correct_option
                              ? 'border-green-600 bg-green-600'
                              : 'border-gray-300 dark:border-gray-600'
                          }`}
                        >
                          {option === question.correct_option && (
                            <div className="w-2 h-2 bg-white rounded-full" />
                          )}
                        </div>
                        <span
                          className={`text-base ${
                            option === question.correct_option
                              ? 'text-green-900 dark:text-green-100 font-medium'
                              : 'text-gray-900 dark:text-gray-100'
                          }`}
                        >
                          {option}
                          {option === question.correct_option && (
                            <span className="ml-2 text-xs text-green-600 dark:text-green-400">
                              (Correct Answer)
                            </span>
                          )}
                        </span>
                      </div>
                    </div>
                    ))
                  ) : (
                    <div className="p-3 rounded-lg border-2 border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20">
                      <p className="text-sm text-yellow-800 dark:text-yellow-200">
                        <span className="font-semibold">Warning:</span> This question has no options available.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <HelpCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No questions available for this chapter
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

