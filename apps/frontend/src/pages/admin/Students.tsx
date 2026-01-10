import { useState, useEffect, useRef, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button, Skeleton, Modal } from '@/components/common'
import StudentTable from '@/components/admin/StudentTable'
import {
  Search,
  Plus,
  X,
  Users,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Sparkles,
  GraduationCap,
  BookOpen,
} from 'lucide-react'
import { studentService } from '@/services/studentService'
import { useToast } from '@/context/ToastContext'
import type { Student } from '@/types/auth.types'
import noDataIllustration from '@/assets/images/undraw_no-data_ig65.svg'

export default function AdminStudents() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchInput, setSearchInput] = useState('')
  const [streamFilter, setStreamFilter] = useState<string>('all')
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; student: Student | null }>({
    open: false,
    student: null,
  })
  const [deleting, setDeleting] = useState(false)
  const hasFetchedRef = useRef(false)

  useEffect(() => {
    if (hasFetchedRef.current) return
    hasFetchedRef.current = true

    const fetchStudents = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await studentService.getAllStudents()
        setStudents(data)
      } catch (err: any) {
        console.error('Error fetching students:', err)
        setError(err.response?.data?.message || 'Failed to load students. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchStudents()
  }, [])

  // Calculate stats
  const studentStats = useMemo(() => {
    const total = students.length
    const science = students.filter((s) => {
      const streamName = s.stream?.name || s.student?.stream?.name
      return streamName === 'science'
    }).length
    const literature = students.filter((s) => {
      const streamName = s.stream?.name || s.student?.stream?.name
      return streamName === 'literature'
    }).length
    const noStream = total - science - literature

    return { total, science, literature, noStream }
  }, [students])

  // Filter students
  const filteredStudents = useMemo(() => {
    let filtered = students

    // Stream filter
    if (streamFilter !== 'all') {
      filtered = filtered.filter((student) => {
        const streamName = student.stream?.name || student.student?.stream?.name
        if (streamFilter === 'none') {
          return !streamName || streamName === 'N/A'
        }
        return streamName === streamFilter
      })
    }

    // Search filter
    if (searchInput.trim()) {
      const query = searchInput.toLowerCase()
      filtered = filtered.filter(
        (student) =>
          student.name?.toLowerCase().includes(query) ||
          student.username?.toLowerCase().includes(query) ||
          student.email?.toLowerCase().includes(query) ||
          student.student?.email?.toLowerCase().includes(query) ||
          student.school_name?.toLowerCase().includes(query) ||
          student.student?.school_name?.toLowerCase().includes(query) ||
          student.city?.toLowerCase().includes(query) ||
          student.student?.city?.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [students, streamFilter, searchInput])

  // Stats cards configuration
  const stats = [
    {
      label: 'Total Students',
      value: studentStats.total,
      icon: Users,
      color: 'text-rafiq-blue-600 dark:text-rafiq-blue-400',
      bgColor: 'bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20',
      filterKey: null,
    },
    {
      label: 'Science',
      value: studentStats.science,
      icon: GraduationCap,
      color: 'text-rafiq-green-600 dark:text-rafiq-green-400',
      bgColor: 'bg-rafiq-green-50 dark:bg-rafiq-green-900/20',
      filterKey: 'science',
    },
    {
      label: 'Literature',
      value: studentStats.literature,
      icon: BookOpen,
      color: 'text-rafiq-orange-600 dark:text-rafiq-orange-400',
      bgColor: 'bg-rafiq-orange-50 dark:bg-rafiq-orange-900/20',
      filterKey: 'literature',
    },
    {
      label: 'No Stream',
      value: studentStats.noStream,
      icon: XCircle,
      color: 'text-gray-600 dark:text-gray-400',
      bgColor: 'bg-gray-50 dark:bg-gray-800',
      filterKey: 'none',
    },
  ]

  const handleDeleteClick = (student: Student) => {
    setDeleteModal({ open: true, student })
  }

  const closeDeleteModal = () => {
    setDeleteModal({ open: false, student: null })
  }

  const handleConfirmDelete = async () => {
    if (!deleteModal.student) return
    setDeleting(true)
    try {
      await studentService.deleteStudent(deleteModal.student.id)
      setStudents(students.filter((s) => s.id !== deleteModal.student!.id))
      showToast(`"${deleteModal.student.name}" deleted successfully`, 'success')
      closeDeleteModal()
    } catch (err) {
      showToast('Failed to delete student', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const handleClearSearch = () => {
    setSearchInput('')
    setStreamFilter('all')
  }

  const handleStreamFilter = (stream: string) => {
    setStreamFilter(stream)
    setSearchInput('')
  }

  const isFiltered = searchInput.trim() || streamFilter !== 'all'

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <DashboardLayout userRole="admin" userName="Admin Name Here" userPlan="Admin Plan">
      <div className="w-full space-y-6">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className={`bg-white dark:bg-gray-900 rounded-xl border-2 p-4 shadow-sm transition-all hover:shadow-md ${
                stat.filterKey && streamFilter === stat.filterKey
                  ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                  : 'border-gray-200 dark:border-gray-800'
              } ${stat.filterKey ? 'cursor-pointer' : 'cursor-default'}`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => stat.filterKey && handleStreamFilter(stat.filterKey)}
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
          ))}
        </div>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tighter text-gray-900 dark:text-gray-100">
              Students
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search students..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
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
              onClick={() => {
                // Navigate to add student page when implemented
              }}
            >
              Add Student
            </Button>
          </div>
        </div>

        {/* Stream Filter */}
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Filter by Stream:
          </label>
          <select
            value={streamFilter}
            onChange={(e) => handleStreamFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
          >
            <option value="all">All Students</option>
            <option value="science">Science</option>
            <option value="literature">Literature</option>
            <option value="none">No Stream</option>
          </select>
        </div>

        {/* Active Filters Indicator */}
        {isFiltered && (
          <motion.div
            className="flex items-center justify-between p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
          >
            <span className="text-sm text-gray-700 dark:text-gray-300">
              {streamFilter !== 'all' ? (
                <>
                  Showing <strong>{streamFilter === 'science' ? 'Science' : streamFilter === 'literature' ? 'Literature' : 'No Stream'}</strong> students
                </>
              ) : (
                <>
                  Results for "<strong>{searchInput}</strong>"
                </>
              )}{' '}
              ({filteredStudents.length} found)
            </span>
            <button
              onClick={handleClearSearch}
              className="text-sm text-yellow-600 dark:text-yellow-400 hover:underline font-medium"
            >
              Clear filters
            </button>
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
            <p className="text-red-600 dark:text-red-400 mb-4">Error loading students: {error}</p>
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

        {/* Empty State */}
        {!loading && !error && filteredStudents.length === 0 && (
          <motion.div
            className="flex flex-col items-center justify-center py-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <img
              src={noDataIllustration}
              alt="No students found"
              className="w-64 h-64 mb-6"
            />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              {isFiltered ? 'No students found' : 'No students yet'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-center max-w-md">
              {isFiltered
                ? 'No students match your search. Try different keywords or clear filters.'
                : 'Get started by adding your first student.'}
            </p>
            {isFiltered ? (
              <Button variant="outline" onClick={handleClearSearch}>
                Clear Filters
              </Button>
            ) : (
              <Button
                leftIcon={<Plus className="h-5 w-5" />}
                onClick={() => {
                  // Navigate to add student page when implemented
                }}
              >
                Add Student
              </Button>
            )}
          </motion.div>
        )}

        {/* Students Table */}
        <AnimatePresence mode="wait">
          {!loading && !error && filteredStudents.length > 0 && (
            <motion.div
              key="table"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden w-full">
                <StudentTable students={filteredStudents} onDelete={handleDeleteClick} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={deleteModal.open}
          onClose={closeDeleteModal}
          title="Delete Student?"
        >
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              Are you sure you want to delete{' '}
              <strong>"{deleteModal.student?.name}"</strong>? This action cannot be undone.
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
