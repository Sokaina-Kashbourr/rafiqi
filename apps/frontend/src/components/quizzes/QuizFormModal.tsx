import { useState, useEffect } from 'react'
import { useQuizzes } from '@/hooks/useQuizzes'
import { subjectService } from '@/services/subjectService'
import { chapterService } from '@/services/chapterService'
import type { Subject, Chapter } from '@/types'
import { BookOpen, HelpCircle, AlertCircle } from 'lucide-react'
import { routes } from '@/constants/routes'
import { useNavigate } from 'react-router-dom'

interface QuizFormModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function QuizFormModal({ isOpen, onClose }: QuizFormModalProps) {
  const navigate = useNavigate()
  const { createQuiz, loading } = useQuizzes()

  const [subjects, setSubjects] = useState<Subject[]>([])
  const [chapters, setChapters] = useState<Chapter[]>([])
  const [selectedSubjectId, setSelectedSubjectId] = useState<number | null>(null)
  const [selectedChapters, setSelectedChapters] = useState<number[]>([])
  const [numOfQuestions, setNumOfQuestions] = useState(10)
  const [selectedLevels, setSelectedLevels] = useState<('medium' | 'hard')[]>(['medium'])
  const [loadingChapters, setLoadingChapters] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (isOpen) {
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
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen && subjects.length > 0) {
      const fetchAllChapters = async () => {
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
    }
  }, [subjects, isOpen])

  const handleSubjectChange = (subjectId: number | null) => {
    setSelectedSubjectId(subjectId)
    // Clear selected chapters when subject changes
    setSelectedChapters([])
  }

  const handleChapterToggle = (chapterId: number) => {
    setSelectedChapters((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedSubjectId) {
      setError('Please select a subject first')
      return
    }

    if (selectedChapters.length === 0) {
      setError('Please select at least one chapter')
      return
    }

    if (selectedLevels.length === 0) {
      setError('Please select at least one difficulty level')
      return
    }

    if (numOfQuestions < 10 || numOfQuestions > 50) {
      setError('Number of questions must be between 10 and 50')
      return
    }

    setError(null)

    // If both levels selected, use 'medium' as default and backend will fill from both
    // Or we can modify backend to accept array - for now using first selected level
    const response = await createQuiz({
      chapters: selectedChapters,
      numOfQuestions,
      level: selectedLevels[0], // Use first selected level, backend will fill from both if needed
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
      onClose()
      navigate(routes.student.quizView(response.quiz_id))
    }
  }

  const chaptersBySubject = subjects.reduce((acc, subject) => {
    acc[subject.id] = chapters.filter((ch) => ch.subject_id === subject.id)
    return acc
  }, {} as Record<number, Chapter[]>)

  return (
    <div className="max-h-[85vh] overflow-y-auto">
      {/* Error Message */}
      {error && (
        <div className="mb-3 md:mb-4 p-2 md:p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-2">
          <AlertCircle className="h-4 w-4 md:h-5 md:w-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
          <p className="text-xs md:text-sm text-red-800 dark:text-red-200">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
        {/* Subject Selection */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-3 md:p-4">
          <div className="flex items-center gap-2 mb-2 md:mb-3">
            <BookOpen className="h-4 w-4 md:h-5 md:w-5 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
            <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-gray-100">
              Select Subject
            </h3>
          </div>
          <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 mb-2 md:mb-3">
            Choose a subject for your quiz (you can select multiple chapters from the same subject)
          </p>
          <select
            value={selectedSubjectId || ''}
            onChange={(e) => handleSubjectChange(e.target.value ? Number(e.target.value) : null)}
            className="custom-select w-full px-3 py-2 md:px-4 md:py-2.5 border-2 border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-900 text-sm md:text-base text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-rafiq-blue-500 focus:border-rafiq-blue-500 transition-all appearance-none cursor-pointer hover:border-gray-400 dark:hover:border-gray-500"
          >
            <option value="" className="bg-white dark:bg-gray-900">Select a subject...</option>
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id} className="bg-white dark:bg-gray-900 rounded-lg">
                {subject.name}
              </option>
            ))}
          </select>
        </div>

        {/* Chapters Selection */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-3 md:p-4">
          <div className="flex items-center gap-2 mb-2 md:mb-3">
            <BookOpen className="h-4 w-4 md:h-5 md:w-5 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
            <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-gray-100">
              Select Chapters
            </h3>
          </div>
          <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 mb-2 md:mb-3">
            Choose one or more chapters from the selected subject
          </p>

          {!selectedSubjectId ? (
            <p className="text-gray-500 dark:text-gray-400 py-2 md:py-3 text-xs md:text-sm">
              Please select a subject first to view chapters
            </p>
          ) : loadingChapters ? (
            <p className="text-gray-500 dark:text-gray-400 py-2 md:py-3 text-xs md:text-sm">Loading chapters...</p>
          ) : (
            (() => {
              const subjectChapters = chaptersBySubject[selectedSubjectId] || []
              return subjectChapters.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 py-2 md:py-3 text-xs md:text-sm">
                  No chapters available for this subject
                </p>
              ) : (
                <div className="space-y-1.5 md:space-y-2 max-h-48 md:max-h-56 overflow-y-auto custom-scrollbar">
                  {subjectChapters.map((chapter) => (
                    <label
                      key={chapter.id}
                      className="flex items-center gap-2 md:gap-3 p-1.5 md:p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={selectedChapters.includes(chapter.id)}
                        onChange={() => handleChapterToggle(chapter.id)}
                        className="w-4 h-4 md:w-5 md:h-5 rounded border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-rafiq-blue-600 focus:ring-2 focus:ring-rafiq-blue-500 focus:ring-offset-0 cursor-pointer transition-all checked:bg-rafiq-blue-600 checked:border-rafiq-blue-600"
                        style={{ accentColor: '#008AF4' }}
                      />
                      <span className="text-xs md:text-sm text-gray-900 dark:text-gray-100">
                        {chapter.name}
                      </span>
                    </label>
                  ))}
                </div>
              )
            })()
          )}
        </div>

        {/* Number of Questions */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-3 md:p-4">
          <div className="flex items-center gap-2 mb-2 md:mb-3">
            <HelpCircle className="h-4 w-4 md:h-5 md:w-5 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
            <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-gray-100">
              Number of Questions
            </h3>
          </div>
          <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 mb-2 md:mb-3">
            Select between 10 and 50 questions
          </p>
          <div className="flex items-center gap-2 md:gap-4">
            <input
              type="range"
              min="10"
              max="50"
              value={numOfQuestions}
              onChange={(e) => setNumOfQuestions(Number(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-rafiq-blue-600"
            />
            <div className="w-16 md:w-20 text-center">
              <span className="text-xl md:text-2xl font-bold text-gray-900 dark:text-gray-100">
                {numOfQuestions}
              </span>
            </div>
          </div>
        </div>

        {/* Difficulty Level */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-3 md:p-4">
          <div className="flex items-center gap-2 mb-2 md:mb-3">
            <HelpCircle className="h-4 w-4 md:h-5 md:w-5 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
            <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-gray-100">
              Difficulty Level
            </h3>
          </div>
          <p className="text-xs md:text-sm text-gray-600 dark:text-gray-400 mb-2 md:mb-3">
            Choose one or both difficulty levels for your quiz
          </p>
          <div className="flex gap-2 md:gap-4">
            <label className="flex-1 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedLevels.includes('medium')}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedLevels([...selectedLevels, 'medium'])
                  } else {
                    setSelectedLevels(selectedLevels.filter((l) => l !== 'medium'))
                  }
                }}
                className="peer sr-only"
              />
              <div
                className={`p-2.5 md:p-3.5 rounded-lg border-2 transition-all text-center ${
                  selectedLevels.includes('medium')
                    ? 'border-rafiq-blue-600 bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20 dark:border-rafiq-blue-500'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <span className="text-sm md:text-base font-semibold text-gray-900 dark:text-gray-100">
                  Medium
                </span>
              </div>
            </label>
            <label className="flex-1 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedLevels.includes('hard')}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedLevels([...selectedLevels, 'hard'])
                  } else {
                    setSelectedLevels(selectedLevels.filter((l) => l !== 'hard'))
                  }
                }}
                className="peer sr-only"
              />
              <div
                className={`p-2.5 md:p-3.5 rounded-lg border-2 transition-all text-center ${
                  selectedLevels.includes('hard')
                    ? 'border-rafiq-blue-600 bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20 dark:border-rafiq-blue-500'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <span className="text-sm md:text-base font-semibold text-gray-900 dark:text-gray-100">Hard</span>
              </div>
            </label>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-2 md:gap-4 pt-2 md:pt-3 border-t border-gray-200 dark:border-gray-800">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 md:px-6 md:py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg text-sm md:text-base font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading || !selectedSubjectId || selectedChapters.length === 0 || selectedLevels.length === 0}
            className="flex-1 px-4 py-2 md:px-6 md:py-2.5 bg-rafiq-blue-600 dark:bg-rafiq-blue-500 text-white rounded-lg text-sm md:text-base font-medium hover:bg-rafiq-blue-700 dark:hover:bg-rafiq-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating Quiz...' : 'Generate Quiz'}
          </button>
        </div>
      </form>
    </div>
  )
}

