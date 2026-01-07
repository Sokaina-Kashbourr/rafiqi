import { useState, useEffect } from 'react'
import { useQuizzes } from '@/hooks/useQuizzes'
import { subjectService } from '@/services/subjectService'
import { chapterService } from '@/services/chapterService'
import { Button } from '@/components/common'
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
      // Reset form state when modal opens
      setSelectedSubjectId(null)
      setSelectedChapters([])
      setNumOfQuestions(10)
      setSelectedLevels(['medium'])
      setError(null)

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

    if (numOfQuestions < 1 || numOfQuestions > 50) {
      setError('Number of questions must be between 1 and 50')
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

  const filteredChapters =
    selectedSubjectId !== null
      ? chapters.filter((ch) => ch.subject_id === selectedSubjectId)
      : []

  return (
    <div className="max-h-[80vh] overflow-y-auto">
      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-red-800 dark:text-red-200">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Subject & Chapters Selection */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Select Chapters
            </h3>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            First choose a subject, then select one or more chapters from that subject
          </p>

          {/* Subject dropdown */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Subject
            </label>
            <select
              value={selectedSubjectId ?? ''}
              onChange={(e) => {
                const value = e.target.value
                const subjectId = value ? Number(value) : null
                setSelectedSubjectId(subjectId)
                setSelectedChapters([])
              }}
              className="mt-1 block w-full rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 py-2.5 px-3 text-sm text-gray-900 dark:text-gray-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
            >
              <option value="">Select a subject...</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>
          </div>

          {/* Chapters list */}
          {loadingChapters ? (
            <p className="text-gray-500 dark:text-gray-400 py-4">Loading chapters...</p>
          ) : !selectedSubjectId ? (
            <p className="text-gray-500 dark:text-gray-400 py-4">
              Please select a subject to see its chapters.
            </p>
          ) : filteredChapters.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 py-4">
              No chapters available for the selected subject.
            </p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto mt-2">
              {filteredChapters.map((chapter) => (
                <label
                  key={chapter.id}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={selectedChapters.includes(chapter.id)}
                    onChange={() => handleChapterToggle(chapter.id)}
                    className="w-4 h-4 rounded border-2 bg-white dark:bg-gray-900 text-yellow-600 focus:ring-yellow-500 focus:ring-2"
                  />
                  <span className="text-sm text-gray-900 dark:text-gray-100">
                    {chapter.name}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Number of Questions */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <HelpCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Number of Questions
            </h3>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Select between 1 and 50 questions
          </p>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="1"
              max="50"
              value={numOfQuestions}
              onChange={(e) => setNumOfQuestions(Number(e.target.value))}
              className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 accent-yellow-600"
            />
            <div className="w-20 text-center">
              <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {numOfQuestions}
              </span>
            </div>
          </div>
        </div>

        {/* Difficulty Level */}
        <div className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <HelpCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Difficulty Level
            </h3>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Choose one or both difficulty levels for your quiz
          </p>
          <div className="flex gap-4">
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
                className={`p-4 rounded-lg border-2 transition-all text-center ${
                  selectedLevels.includes('medium')
                    ? 'border-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 dark:border-yellow-500'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">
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
                className={`p-4 rounded-lg border-2 transition-all text-center ${
                  selectedLevels.includes('hard')
                    ? 'border-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 dark:border-yellow-500'
                    : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">Hard</span>
              </div>
            </label>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-4 pt-4 border-t border-gray-200 dark:border-gray-800">
          <Button
            type="button"
            onClick={onClose}
            variant="outline"
            className="flex-1 font-medium"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading || !selectedSubjectId || selectedChapters.length === 0 || selectedLevels.length === 0}
            isLoading={loading}
            className="flex-1 font-medium"
          >
            {loading ? 'Creating Quiz...' : 'Generate Quiz'}
          </Button>
        </div>
      </form>
    </div>
  )
}

