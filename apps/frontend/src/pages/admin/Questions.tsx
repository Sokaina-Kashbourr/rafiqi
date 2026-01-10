import { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button, Skeleton, Modal } from '@/components/common'
import QuestionTable from '@/components/admin/QuestionTable'
import {
  Search,
  Plus,
  X,
  HelpCircle,
  Sparkles,
  XCircle,
  BookOpen,
} from 'lucide-react'
import { adminQuestionService, type QuestionWithChapter } from '@/services/adminQuestionService'
import { adminChapterService } from '@/services/adminChapterService'
import { adminSubjectService } from '@/services/adminSubjectService'
import { useToast } from '@/context/ToastContext'
import type { Subject } from '@/types/subject.types'
import type { ChapterWithSubject } from '@/services/adminChapterService'
import noDataIllustration from '@/assets/images/undraw_no-data_ig65.svg'

export default function AdminQuestions() {
  const { showToast } = useToast()
  const [questions, setQuestions] = useState<QuestionWithChapter[]>([])
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [chapters, setChapters] = useState<ChapterWithSubject[]>([])
  const [selectedSubjectId, setSelectedSubjectId] = useState<number | null>(null)
  const [selectedChapterId, setSelectedChapterId] = useState<number | null>(null)
  const [streamFilter, setStreamFilter] = useState<string>('all')
  const [loading, setLoading] = useState(false)
  const [loadingSubjects, setLoadingSubjects] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchInput, setSearchInput] = useState('')
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; question: QuestionWithChapter | null }>({
    open: false,
    question: null,
  })
  const [deleting, setDeleting] = useState(false)
  const hasFetchedSubjectsRef = useRef(false)
  const lastFetchedSubjectIdRef = useRef<number | null>(null)
  const lastFetchedChapterIdRef = useRef<number | null>(null)

  // Fetch subjects on mount
  useEffect(() => {
    if (hasFetchedSubjectsRef.current) return
    hasFetchedSubjectsRef.current = true

    const fetchSubjects = async () => {
      try {
        setLoadingSubjects(true)
        const data = await adminSubjectService.getAllSubjects()
        setSubjects(data)
        if (data.length > 0) {
          setSelectedSubjectId(data[0].id)
        }
      } catch (err: unknown) {
        console.error('Error fetching subjects:', err)
        const errorMessage = err instanceof Error && 'response' in err 
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message 
          : undefined
        setError(errorMessage || 'Failed to load subjects. Please try again.')
      } finally {
        setLoadingSubjects(false)
      }
    }

    fetchSubjects()
  }, [])

  // Fetch chapters when subject is selected
  
  useEffect(() => {
    if (!selectedSubjectId) {
      setChapters([])
      setSelectedChapterId(null)
      lastFetchedSubjectIdRef.current = null
      return
    }
    if (lastFetchedSubjectIdRef.current === selectedSubjectId) return
    lastFetchedSubjectIdRef.current = selectedSubjectId

    const fetchChapters = async () => {
      try {
        setLoading(true)
        const data = await adminChapterService.getChaptersBySubject(selectedSubjectId)
        setChapters(data)
        if (data.length > 0) {
          setSelectedChapterId(data[0].id)
        } else {
          setSelectedChapterId(null)
        }
      } catch (err: unknown) {
        console.error('Error fetching chapters:', err)
        setChapters([])
        setSelectedChapterId(null)
      } finally {
        setLoading(false)
      }
    }

    fetchChapters()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSubjectId])

  // Fetch questions when chapter is selected
  useEffect(() => {
    if (!selectedSubjectId || !selectedChapterId) {
      setQuestions([])
      setLoading(false) // Stop loading when no selection
      lastFetchedChapterIdRef.current = null
      return
    }
    if (lastFetchedChapterIdRef.current === selectedChapterId) return
    lastFetchedChapterIdRef.current = selectedChapterId

    const fetchQuestions = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await adminQuestionService.getQuestionsByChapter(selectedSubjectId, selectedChapterId)
        setQuestions(data)
      } catch (err: unknown) {
        console.error('Error fetching questions:', err)
        const errorMessage = err instanceof Error && 'response' in err 
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message 
          : undefined
        setError(errorMessage || 'Failed to load questions. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchQuestions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedChapterId])

  // Filter subjects by stream
  const filteredSubjects = useMemo(() => {
    if (streamFilter === 'all') return subjects
    return subjects.filter((subject) => {
      const streamName = subject.stream?.name
      if (streamFilter === 'none') {
        return !streamName
      }
      return streamName === streamFilter
    })
  }, [subjects, streamFilter])

  // Filter questions
  const filteredQuestions = useMemo(() => {
    let filtered = questions

    // Search filter
    if (searchInput.trim()) {
      const query = searchInput.toLowerCase()
      filtered = filtered.filter(
        (question) =>
          question.question_text.toLowerCase().includes(query) ||
          question.correct_option.toLowerCase().includes(query) ||
          (Array.isArray(question.options) 
            ? question.options.some(opt => opt.toLowerCase().includes(query))
            : false)
      )
    }

    return filtered
  }, [questions, searchInput])

  // Calculate stats
  const subjectStats = useMemo(() => {
    const total = subjects.length
    const science = subjects.filter((s) => s.stream?.name === 'science').length
    const literature = subjects.filter((s) => s.stream?.name === 'literature').length
    const noStream = subjects.filter((s) => !s.stream?.name).length

    return { total, science, literature, noStream }
  }, [subjects])

  const handleStreamFilter = (stream: string) => {
    setStreamFilter(stream)
    // Reset selected subject if it's not in the filtered list
    if (stream !== 'all') {
      const filtered = subjects.filter((s) => {
        const streamName = s.stream?.name
        if (stream === 'none') return !streamName
        return streamName === stream
      })
      if (selectedSubjectId && !filtered.find((s) => s.id === selectedSubjectId)) {
        setSelectedSubjectId(filtered.length > 0 ? filtered[0].id : null)
        setSelectedChapterId(null)
      }
    }
  }

  const handleDeleteClick = (question: QuestionWithChapter) => {
    setDeleteModal({ open: true, question })
  }

  const closeDeleteModal = () => {
    setDeleteModal({ open: false, question: null })
  }

  const handleConfirmDelete = async () => {
    if (!deleteModal.question || !selectedSubjectId || !selectedChapterId) return
    setDeleting(true)
    try {
      await adminQuestionService.deleteQuestion(selectedSubjectId, selectedChapterId, deleteModal.question.id)
      setQuestions(questions.filter((q) => q.id !== deleteModal.question!.id))
      showToast('Question deleted successfully', 'success')
      closeDeleteModal()
    } catch (err) {
      showToast('Failed to delete question', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const handleClearSearch = () => {
    setSearchInput('')
  }

  const selectedSubject = subjects.find((s) => s.id === selectedSubjectId)
  const selectedChapter = chapters.find((c) => c.id === selectedChapterId)

  // Show loading state while fetching subjects
  if (loadingSubjects) {
    return (
      <DashboardLayout userRole="admin" userName="Admin Name Here" userPlan="Admin Plan">
        <div className="w-full space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} variant="card" width="100%" height="100px" />
            ))}
          </div>
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <Skeleton variant="circle" width="48px" height="48px" className="mx-auto mb-4" />
              <Skeleton variant="text" width="200px" height="24px" className="mx-auto" />
            </div>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout userRole="admin" userName="Admin Name Here" userPlan="Admin Plan">
      <div className="w-full space-y-6">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              label: 'Total Subjects',
              value: subjectStats.total,
              icon: BookOpen,
              color: 'text-rafiq-blue-600 dark:text-rafiq-blue-400',
              bgColor: 'bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20',
              filterKey: null,
              onClick: null,
            },
            {
              label: 'Science',
              value: subjectStats.science,
              icon: BookOpen,
              color: 'text-rafiq-green-600 dark:text-rafiq-green-400',
              bgColor: 'bg-rafiq-green-50 dark:bg-rafiq-green-900/20',
              filterKey: 'science',
              onClick: () => handleStreamFilter(streamFilter === 'science' ? 'all' : 'science'),
            },
            {
              label: 'Literature',
              value: subjectStats.literature,
              icon: BookOpen,
              color: 'text-rafiq-yellow-600 dark:text-rafiq-yellow-400',
              bgColor: 'bg-rafiq-yellow-50 dark:bg-rafiq-yellow-900/20',
              filterKey: 'literature',
              onClick: () => handleStreamFilter(streamFilter === 'literature' ? 'all' : 'literature'),
            },
            {
              label: 'No Stream',
              value: subjectStats.noStream,
              icon: BookOpen,
              color: 'text-gray-600 dark:text-gray-400',
              bgColor: 'bg-gray-50 dark:bg-gray-900/20',
              filterKey: 'none',
              onClick: () => handleStreamFilter(streamFilter === 'none' ? 'all' : 'none'),
            },
          ].map((stat, index) => {
            const isActive = stat.filterKey !== null && streamFilter === stat.filterKey
            return (
              <motion.div
                key={stat.label}
                className={`bg-white dark:bg-gray-900 rounded-xl border-2 p-4 shadow-sm transition-all hover:shadow-md ${
                  isActive
                    ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                    : 'border-gray-200 dark:border-gray-800'
                } ${stat.onClick ? 'cursor-pointer' : 'cursor-default'}`}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={stat.onClick || undefined}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {stat.value}
                    </p>
                    <p className="text-xs font-medium text-gray-600 dark:text-gray-400 truncate">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Page Header */}
        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center gap-3">
            <Sparkles className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tighter text-gray-900 dark:text-gray-100">
              Questions
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-wrap">
            {/* Subject Selector */}
            <select
              value={selectedSubjectId || ''}
              onChange={(e) => {
                setSelectedSubjectId(Number(e.target.value) || null)
                setSelectedChapterId(null)
              }}
              className="px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm min-w-[180px]"
            >
              <option value="">Select a subject...</option>
              {filteredSubjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name} ({subject.stream?.name || 'No Stream'})
                </option>
              ))}
            </select>

            {/* Chapter Selector */}
            <select
              value={selectedChapterId || ''}
              onChange={(e) => setSelectedChapterId(Number(e.target.value) || null)}
              disabled={!selectedSubjectId || chapters.length === 0}
              className="px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              <option value="">Select a chapter...</option>
              {chapters.map((chapter) => (
                <option key={chapter.id} value={chapter.id}>
                  {chapter.title || chapter.name}
                </option>
              ))}
            </select>

            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                disabled={!selectedChapterId}
                className="w-full pl-10 pr-10 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed text-sm"
              />
              {searchInput && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  title="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <Button
              leftIcon={<Plus className="h-5 w-5" />}
              to={`/admin/questions/add${selectedSubjectId ? `?subjectId=${selectedSubjectId}${selectedChapterId ? `&chapterId=${selectedChapterId}` : ''}` : ''}`}
              disabled={!selectedChapterId}
            >
              Add Question
            </Button>
          </div>
        </div>

        {/* Subject & Chapter Info */}
        {selectedSubject && selectedChapter && (
          <motion.div
            className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-sm text-gray-700 dark:text-gray-300">
              Showing questions for: <strong>{selectedSubject.name}</strong> → <strong>{selectedChapter.title || selectedChapter.name}</strong>
            </p>
          </motion.div>
        )}

        {/* Error State */}
        {error && (
          <motion.div
            className="flex flex-col items-center justify-center p-12 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <XCircle className="h-12 w-12 text-red-600 dark:text-red-400 mb-4" />
            <p className="text-red-600 dark:text-red-400 mb-4">Error loading questions: {error}</p>
            <Button variant="outline" onClick={() => window.location.reload()}>
              Retry
            </Button>
          </motion.div>
        )}

        {/* Loading State */}
        {loading && selectedSubjectId && selectedChapterId && (
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="space-y-4 w-full max-w-4xl">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                  <Skeleton variant="circle" width="40px" height="40px" />
                  <div className="flex-1 space-y-2">
                    <Skeleton variant="text" width="30%" height="20px" />
                    <Skeleton variant="text" width="60%" height="16px" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State - No Subjects */}
        {subjects.length === 0 && !loading && !error && (
          <motion.div
            className="flex flex-col items-center justify-center min-h-[60vh]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <img
              src={noDataIllustration}
              alt="No subjects found"
              className="w-64 h-64 mb-6"
            />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              No subjects available
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-center max-w-md">
              There are no subjects in the system. Get started by adding your first subject.
            </p>
            <Button
              leftIcon={<Plus className="h-5 w-5" />}
              to="/admin/subjects/add"
            >
              Add Subject
            </Button>
          </motion.div>
        )}

        {/* Empty State - No Subject/Chapter Selected */}
        {subjects.length > 0 && (!selectedSubjectId || !selectedChapterId) && !loading && (
          <motion.div
            className="flex flex-col items-center justify-center min-h-[60vh]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <HelpCircle className="h-16 w-16 text-gray-400 dark:text-gray-500 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              {!selectedSubjectId ? 'Select a Subject' : 'Select a Chapter'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-center max-w-md">
              {!selectedSubjectId
                ? 'Please select a subject from the dropdown above to view its chapters and questions.'
                : chapters.length === 0
                ? 'This subject has no chapters yet. Add a chapter to get started.'
                : 'Please select a chapter from the dropdown above to view its questions.'}
            </p>
            {!selectedSubjectId && (
              <Button
                leftIcon={<Plus className="h-5 w-5" />}
                to="/admin/subjects/add"
              >
                Add Subject
              </Button>
            )}
            {selectedSubjectId && chapters.length === 0 && (
              <Button
                leftIcon={<Plus className="h-5 w-5" />}
                to={`/admin/chapters/add?subjectId=${selectedSubjectId}`}
              >
                Add Chapter
              </Button>
            )}
          </motion.div>
        )}

        {/* Empty State - No Questions */}
        {selectedSubjectId && selectedChapterId && !loading && !error && filteredQuestions.length === 0 && (
          <motion.div
            className="flex flex-col items-center justify-center min-h-[60vh]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <img
              src={noDataIllustration}
              alt="No questions found"
              className="w-64 h-64 mb-6"
            />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              {searchInput ? 'No questions found' : 'No questions yet'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-center max-w-md">
              {searchInput
                ? 'No questions match your search. Try different keywords or clear filters.'
                : `Get started by adding your first question to "${selectedChapter?.title || selectedChapter?.name}".`}
            </p>
            {searchInput ? (
              <Button variant="outline" onClick={handleClearSearch}>
                Clear Search
              </Button>
            ) : (
              <Button
                leftIcon={<Plus className="h-5 w-5" />}
                to={`/admin/questions/add${selectedSubjectId ? `?subjectId=${selectedSubjectId}${selectedChapterId ? `&chapterId=${selectedChapterId}` : ''}` : ''}`}
              >
                Add Question
              </Button>
            )}
          </motion.div>
        )}

        {/* Questions Table */}
        <AnimatePresence mode="wait">
          {!loading && !error && selectedChapterId && filteredQuestions.length > 0 && (
            <motion.div
              key="table"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden w-full">
                <QuestionTable
                  questions={filteredQuestions}
                  onDelete={handleDeleteClick}
                  subjectId={selectedSubjectId || undefined}
                  chapterId={selectedChapterId || undefined}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={deleteModal.open}
          onClose={closeDeleteModal}
          title="Delete Question?"
        >
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              Are you sure you want to delete this question? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={closeDeleteModal}>
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={handleConfirmDelete}
                isLoading={deleting}
                disabled={deleting}
              >
                Delete
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </DashboardLayout>
  )
}
