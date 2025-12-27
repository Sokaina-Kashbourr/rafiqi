import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { useQuizzes } from '@/hooks/useQuizzes'
import { subjectService } from '@/services/subjectService'
import { chapterService } from '@/services/chapterService'
import type { Subject, Chapter } from '@/types'
import { routes } from '@/constants/routes'
import { BookOpen, HelpCircle, AlertCircle } from 'lucide-react'
import noDataIllustration from '@/assets/images/undraw_no-data_ig65.svg'

export default function QuizCreate() {
  const navigate = useNavigate()
  const { createQuiz, loading } = useQuizzes()

  const [subjects, setSubjects] = useState<Subject[]>([])
  const [chapters, setChapters] = useState<Chapter[]>([])
  const [selectedChapters, setSelectedChapters] = useState<number[]>([])
  const [numOfQuestions, setNumOfQuestions] = useState(10)
  const [level, setLevel] = useState<'medium' | 'hard'>('medium')
  const [loadingChapters, setLoadingChapters] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const data = await subjectService.getAllSubjects()
        setSubjects(data)
      } catch (err) {
        console.error('Error fetching subjects:', err)
        setError('Failed to load subjects. Please try again.')
      }
    }

    fetchSubjects()
  }, [])

  useEffect(() => {
    const fetchAllChapters = async () => {
      if (subjects.length === 0) return

      try {
        setLoadingChapters(true)
        const allChapters = await chapterService.getAllChapters()
        setChapters(allChapters)
      } catch (err) {
        console.error('Error fetching chapters:', err)
        setError('Failed to load chapters. Please try again.')
      } finally {
        setLoadingChapters(false)
      }
    }

    fetchAllChapters()
  }, [subjects])

  const handleChapterToggle = (chapterId: number) => {
    setSelectedChapters((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (selectedChapters.length === 0) {
      setError('Please select at least one chapter')
      return
    }

    if (numOfQuestions < 10 || numOfQuestions > 50) {
      setError('Number of questions must be between 10 and 50')
      return
    }

    setError(null)

    const response = await createQuiz({
      chapters: selectedChapters,
      numOfQuestions,
      level,
    })

    if (response) {
      // Store quiz data in sessionStorage for QuizView to access
      sessionStorage.setItem(
        `quiz_${response.quiz_id}`,
        JSON.stringify({
          questions: response.questions,
          quiz_id: response.quiz_id,
          requested: response.requested,
          count: response.count,
        })
      )
      navigate(routes.student.quizView(response.quiz_id))
    }
  }

  const chaptersBySubject = subjects.reduce((acc, subject) => {
    acc[subject.id] = chapters.filter((ch) => ch.subject_id === subject.id)
    return acc
  }, {} as Record<number, Chapter[]>)

  return (
    <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
      <div className="w-full max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-gray-900 dark:text-gray-100 mb-2">
            Create Quiz
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Select chapters, set difficulty, and generate a customized quiz
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Chapters Selection */}
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-5 w-5 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Select Chapters
              </h2>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Choose one or more chapters for your quiz
            </p>

            {loadingChapters ? (
              <p className="text-gray-500 dark:text-gray-400 py-4">Loading chapters...</p>
            ) : chapters.length === 0 ? (
              <div className="text-center py-16">
                <motion.img
                  src={noDataIllustration}
                  alt="No chapters found"
                  className="w-64 h-64 mx-auto mb-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    y: [0, -10, 0], // Floating animation
                  }}
                  transition={{ 
                    opacity: { duration: 0.6 },
                    scale: { duration: 0.6 },
                    y: {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }}
                />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  No Chapters Available
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  There are no chapters available to create a quiz from.
                </p>
              </div>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {subjects.map((subject) => {
                  const subjectChapters = chaptersBySubject[subject.id] || []
                  if (subjectChapters.length === 0) return null

                  return (
                    <div key={subject.id} className="border-b border-gray-200 dark:border-gray-800 pb-4 last:border-0 last:pb-0">
                      <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                        {subject.name}
                      </h3>
                      <div className="space-y-2 pl-4">
                        {subjectChapters.map((chapter) => (
                          <label
                            key={chapter.id}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                          >
                            <input
                              type="checkbox"
                              checked={selectedChapters.includes(chapter.id)}
                              onChange={() => handleChapterToggle(chapter.id)}
                              className="w-4 h-4 text-rafiq-blue-600 border-gray-300 rounded focus:ring-rafiq-blue-500 focus:ring-2"
                            />
                            <span className="text-sm text-gray-900 dark:text-gray-100">
                              {chapter.name}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Number of Questions */}
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle className="h-5 w-5 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Number of Questions
              </h2>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Select between 10 and 50 questions
            </p>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="10"
                max="50"
                value={numOfQuestions}
                onChange={(e) => setNumOfQuestions(Number(e.target.value))}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-rafiq-blue-600"
              />
              <div className="w-20 text-center">
                <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {numOfQuestions}
                </span>
              </div>
            </div>
          </div>

          {/* Difficulty Level */}
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle className="h-5 w-5 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Difficulty Level
              </h2>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Choose the difficulty level for your quiz
            </p>
            <div className="flex gap-4">
              <label className="flex-1 cursor-pointer">
                <input
                  type="radio"
                  name="level"
                  value="medium"
                  checked={level === 'medium'}
                  onChange={(e) => setLevel(e.target.value as 'medium' | 'hard')}
                  className="peer sr-only"
                />
                <div className="p-4 rounded-lg border-2 border-gray-200 dark:border-gray-700 peer-checked:border-rafiq-blue-600 peer-checked:bg-rafiq-blue-50 dark:peer-checked:bg-rafiq-blue-900/20 dark:peer-checked:border-rafiq-blue-500 transition-all text-center">
                  <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Medium
                  </span>
                </div>
              </label>
              <label className="flex-1 cursor-pointer">
                <input
                  type="radio"
                  name="level"
                  value="hard"
                  checked={level === 'hard'}
                  onChange={(e) => setLevel(e.target.value as 'medium' | 'hard')}
                  className="peer sr-only"
                />
                <div className="p-4 rounded-lg border-2 border-gray-200 dark:border-gray-700 peer-checked:border-rafiq-blue-600 peer-checked:bg-rafiq-blue-50 dark:peer-checked:bg-rafiq-blue-900/20 dark:peer-checked:border-rafiq-blue-500 transition-all text-center">
                  <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Hard
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex-1 px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-lg font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || selectedChapters.length === 0}
              className="flex-1 px-6 py-3 bg-rafiq-blue-600 dark:bg-rafiq-blue-500 text-white rounded-lg font-medium hover:bg-rafiq-blue-700 dark:hover:bg-rafiq-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Quiz...' : 'Generate Quiz'}
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  )
}
