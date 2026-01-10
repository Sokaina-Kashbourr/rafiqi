import { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button, Skeleton, Modal } from '@/components/common'
import ChapterTable from '@/components/admin/ChapterTable'
import {
  Search,
  Plus,
  X,
  FileText,
  Sparkles,
  XCircle,
  BookOpen,
  HelpCircle,
} from 'lucide-react'
import { adminChapterService, type ChapterWithSubject } from '@/services/adminChapterService'
import { adminSubjectService } from '@/services/adminSubjectService'
import { useToast } from '@/context/ToastContext'
import type { Subject } from '@/types/subject.types'
import noDataIllustration from '@/assets/images/undraw_no-data_ig65.svg'

export default function AdminChapters() {
  const { showToast } = useToast()
  const [chapters, setChapters] = useState<ChapterWithSubject[]>([])
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [selectedSubjectId, setSelectedSubjectId] = useState<number | null>(null)
  const [streamFilter, setStreamFilter] = useState<string>('all')
  const [questionFilter, setQuestionFilter] = useState<string | null>(null) // 'with' | 'without' | null
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchInput, setSearchInput] = useState('')
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; chapter: ChapterWithSubject | null }>({
    open: false,
    chapter: null,
  })
  const [deleting, setDeleting] = useState(false)
  const hasFetchedSubjectsRef = useRef(false)
  const lastFetchedSubjectIdRef = useRef<number | null>(null)

  // Fetch subjects on mount
  useEffect(() => {
    if (hasFetchedSubjectsRef.current) return
    hasFetchedSubjectsRef.current = true

    const fetchSubjects = async () => {
      try {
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
      }
    }

    fetchSubjects()
  }, [])

  // Fetch chapters when subject is selected
  
  useEffect(() => {
    if (!selectedSubjectId) return
    if (lastFetchedSubjectIdRef.current === selectedSubjectId) return
    lastFetchedSubjectIdRef.current = selectedSubjectId

    const fetchChapters = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await adminChapterService.getChaptersBySubject(selectedSubjectId)
        setChapters(data)
      } catch (err: unknown) {
        console.error('Error fetching chapters:', err)
        const errorMessage = err instanceof Error && 'response' in err 
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message 
          : undefined
        setError(errorMessage || 'Failed to load chapters. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchChapters()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSubjectId])

  // Calculate stats
  const chapterStats = useMemo(() => {
    const total = chapters.length
    const withQuestions = chapters.filter((c) => {
      const count = (c as any).questions_count ?? c.questions?.length ?? 0
      return count > 0
    }).length
    const withoutQuestions = total - withQuestions

    return { total, withQuestions, withoutQuestions }
  }, [chapters])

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

  // Filter chapters
  const filteredChapters = useMemo(() => {
    let filtered = chapters

    // Question filter
    if (questionFilter === 'with') {
      filtered = filtered.filter((chapter) => {
        const count = (chapter as any).questions_count ?? chapter.questions?.length ?? 0
        return count > 0
      })
    } else if (questionFilter === 'without') {
      filtered = filtered.filter((chapter) => {
        const count = (chapter as any).questions_count ?? chapter.questions?.length ?? 0
        return count === 0
      })
    }

    // Search filter
    if (searchInput.trim()) {
      const query = searchInput.toLowerCase()
      filtered = filtered.filter(
        (chapter) =>
          (chapter.title || chapter.name || '').toLowerCase().includes(query) ||
          (chapter.description || '').toLowerCase().includes(query)
      )
    }

    return filtered
  }, [chapters, questionFilter, searchInput])

  const handleDeleteClick = (chapter: ChapterWithSubject) => {
    setDeleteModal({ open: true, chapter })
  }

  const closeDeleteModal = () => {
    setDeleteModal({ open: false, chapter: null })
  }

  const handleConfirmDelete = async () => {
    if (!deleteModal.chapter || !selectedSubjectId) return
    setDeleting(true)
    try {
      await adminChapterService.deleteChapter(selectedSubjectId, deleteModal.chapter.id)
      setChapters(chapters.filter((c) => c.id !== deleteModal.chapter!.id))
      showToast(`"${deleteModal.chapter.title || deleteModal.chapter.name}" deleted successfully`, 'success')
      closeDeleteModal()
    } catch (err) {
      showToast('Failed to delete chapter', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const handleClearSearch = () => {
    setSearchInput('')
    setQuestionFilter(null)
  }

  const handleQuestionFilter = (filter: 'with' | 'without' | null) => {
    setQuestionFilter(filter === questionFilter ? null : filter)
  }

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
      }
    }
  }

  const selectedSubject = subjects.find((s) => s.id === selectedSubjectId)

  // Stats cards configuration
  const stats = [
    {
      label: 'Total Chapters',
      value: chapterStats.total,
      icon: FileText,
      color: 'text-rafiq-blue-600 dark:text-rafiq-blue-400',
      bgColor: 'bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20',
      filterKey: null,
      onClick: null,
    },
    {
      label: 'With Questions',
      value: chapterStats.withQuestions,
      icon: HelpCircle,
      color: 'text-rafiq-green-600 dark:text-rafiq-green-400',
      bgColor: 'bg-rafiq-green-50 dark:bg-rafiq-green-900/20',
      filterKey: 'with',
      onClick: () => handleQuestionFilter('with'),
    },
    {
      label: 'Without Questions',
      value: chapterStats.withoutQuestions,
      icon: BookOpen,
      color: 'text-rafiq-orange-600 dark:text-rafiq-orange-400',
      bgColor: 'bg-rafiq-orange-50 dark:bg-rafiq-orange-900/20',
      filterKey: 'without',
      onClick: () => handleQuestionFilter('without'),
    },
  ]

  return (
    <DashboardLayout userRole="admin" userName="Admin Name Here" userPlan="Admin Plan">
      <div className="w-full space-y-6">
        {/* Stats Bar */}
        {selectedSubjectId && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {stats.map((stat, index) => {
              const isActive = stat.filterKey !== null && questionFilter === stat.filterKey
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
                        {loading ? '...' : stat.value}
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
        )}

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tighter text-gray-900 dark:text-gray-100">
              Chapters
            </h1>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {/* Stream Filter */}
            <select
              value={streamFilter}
              onChange={(e) => handleStreamFilter(e.target.value)}
              className="px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
            >
              <option value="all">All Streams</option>
              <option value="science">Science</option>
              <option value="literature">Literature</option>
              <option value="none">No Stream</option>
            </select>

            {/* Subject Selector */}
            <select
              value={selectedSubjectId || ''}
              onChange={(e) => setSelectedSubjectId(Number(e.target.value) || null)}
              className="px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm min-w-[180px]"
            >
              <option value="">Select a subject...</option>
              {filteredSubjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name} {subject.stream && `(${subject.stream.name})`}
                </option>
              ))}
            </select>

            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search chapters..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                disabled={!selectedSubjectId}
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
              to={`/admin/chapters/add${selectedSubjectId ? `?subjectId=${selectedSubjectId}` : ''}`}
              disabled={!selectedSubjectId}
            >
              Add Chapter
            </Button>
          </div>
        </div>

        {/* Subject Info and Active Filters */}
        {selectedSubject && (
          <motion.div
            className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center justify-between flex-wrap gap-2">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Showing chapters for: <strong>{selectedSubject.name}</strong>
                {selectedSubject.stream && (
                  <> ({selectedSubject.stream.name})</>
                )}
                {questionFilter && (
                  <> • <strong>{questionFilter === 'with' ? 'With Questions' : 'Without Questions'}</strong></>
                )}
              </p>
              {(questionFilter || searchInput.trim()) && (
                <button
                  onClick={handleClearSearch}
                  className="text-sm text-yellow-600 dark:text-yellow-400 hover:underline font-medium"
                >
                  Clear filters
                </button>
              )}
            </div>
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
            <p className="text-red-600 dark:text-red-400 mb-4">Error loading chapters: {error}</p>
            <Button variant="outline" onClick={() => window.location.reload()}>
              Retry
            </Button>
          </motion.div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="space-y-4">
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
        )}

        {/* Empty State - No Subject Selected */}
        {!selectedSubjectId && !loading && (
          <motion.div
            className="flex flex-col items-center justify-center py-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <FileText className="h-16 w-16 text-gray-400 dark:text-gray-500 mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              Select a Subject
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-center max-w-md">
              Please select a subject from the dropdown above to view its chapters.
            </p>
          </motion.div>
        )}

        {/* Empty State - No Chapters */}
        {selectedSubjectId && !loading && !error && filteredChapters.length === 0 && (
          <motion.div
            className="flex flex-col items-center justify-center py-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <img
              src={noDataIllustration}
              alt="No chapters found"
              className="w-64 h-64 mb-6"
            />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              {searchInput ? 'No chapters found' : 'No chapters yet'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-center max-w-md">
              {searchInput
                ? 'No chapters match your search. Try different keywords or clear filters.'
                : `Get started by adding your first chapter to "${selectedSubject?.name}".`}
            </p>
            {searchInput ? (
              <Button variant="outline" onClick={handleClearSearch}>
                Clear Search
              </Button>
            ) : (
              <Button
                leftIcon={<Plus className="h-5 w-5" />}
                to={`/admin/chapters/add${selectedSubjectId ? `?subjectId=${selectedSubjectId}` : ''}`}
              >
                Add Chapter
              </Button>
            )}
          </motion.div>
        )}

        {/* Chapters Table */}
        <AnimatePresence mode="wait">
          {!loading && !error && selectedSubjectId && filteredChapters.length > 0 && (
            <motion.div
              key="table"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden w-full">
                <ChapterTable chapters={filteredChapters} onDelete={handleDeleteClick} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={deleteModal.open}
          onClose={closeDeleteModal}
          title="Delete Chapter?"
        >
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              Are you sure you want to delete{' '}
              <strong>"{deleteModal.chapter?.title || deleteModal.chapter?.name}"</strong>? This action cannot be undone.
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
