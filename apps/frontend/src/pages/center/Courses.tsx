import { useState, useEffect, useRef, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button, Skeleton, Modal } from '@/components/common'
import {
  Search,
  Plus,
  X,
  GraduationCap,
  Sparkles,
  XCircle,
  Edit,
  Trash2,
  Eye,
} from 'lucide-react'
import { centerCourseService } from '@/services/centerCourseService'
import { useToast } from '@/context/ToastContext'
import type { Course } from '@/types/course.types'
import noDataIllustration from '@/assets/images/undraw_no-data_ig65.svg'

export default function CenterCourses() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchInput, setSearchInput] = useState('')
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; course: Course | null }>({
    open: false,
    course: null,
  })
  const [deleting, setDeleting] = useState(false)
  const hasFetchedRef = useRef(false)

  useEffect(() => {
    if (hasFetchedRef.current) return
    hasFetchedRef.current = true

    const fetchCourses = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await centerCourseService.getAllCourses()
        setCourses(data)
      } catch (err: unknown) {
        console.error('Error fetching courses:', err)
        const errorMessage = err instanceof Error && 'response' in err 
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message 
          : undefined
        setError(errorMessage || 'Failed to load courses. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchCourses()
  }, [])

  // Filter courses
  const filteredCourses = useMemo(() => {
    let filtered = courses

    // Search filter
    if (searchInput.trim()) {
      const query = searchInput.toLowerCase()
      filtered = filtered.filter(
        (course) =>
          course.title?.toLowerCase().includes(query) ||
          course.description?.toLowerCase().includes(query) ||
          course.teacher?.toLowerCase().includes(query) ||
          course.subject?.name?.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [courses, searchInput])

  const handleDeleteClick = (course: Course) => {
    setDeleteModal({ open: true, course })
  }

  const closeDeleteModal = () => {
    setDeleteModal({ open: false, course: null })
  }

  const handleConfirmDelete = async () => {
    if (!deleteModal.course) return

    try {
      setDeleting(true)
      await centerCourseService.deleteCourse(deleteModal.course.id)
      setCourses(courses.filter((c) => c.id !== deleteModal.course!.id))
      showToast('Course deleted successfully', 'success')
      closeDeleteModal()
    } catch (err: unknown) {
      console.error('Error deleting course:', err)
      const errorMessage = err instanceof Error && 'response' in err 
        ? (err as { response?: { data?: { message?: string } } }).response?.data?.message 
        : undefined
      showToast(errorMessage || 'Failed to delete course. Please try again.', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const handleClearSearch = () => {
    setSearchInput('')
  }

  const handleRowClick = (courseId: number) => {
    navigate(`/center/courses/${courseId}/edit`)
  }

  if (loading) {
    return (
      <DashboardLayout userRole="center" userName="Center" userPlan="Center Plan">
        <div className="w-full space-y-6">
          <Skeleton variant="text" width="200px" height="40px" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <Skeleton key={index} variant="card" width="100%" height="200px" />
            ))}
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (error) {
    return (
      <DashboardLayout userRole="center" userName="Center" userPlan="Center Plan">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <XCircle className="h-12 w-12 text-red-600 dark:text-red-400 mx-auto mb-4" />
            <p className="text-red-600 dark:text-red-400">{error}</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout userRole="center" userName="Center" userPlan="Center Plan">
      <div className="w-full space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tighter text-gray-900 dark:text-gray-100">
              My Courses
            </h1>
          </div>

          <Button
            leftIcon={<Plus className="h-5 w-5" />}
            to="/center/courses/add"
          >
            Add Course
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search courses..."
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

        {/* Error State */}
        {error && (
          <motion.div
            className="flex flex-col items-center justify-center p-12 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <XCircle className="h-12 w-12 text-red-600 dark:text-red-400 mb-4" />
            <p className="text-red-600 dark:text-red-400 mb-4">Error loading courses: {error}</p>
            <Button variant="outline" onClick={() => window.location.reload()}>
              Retry
            </Button>
          </motion.div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredCourses.length === 0 && (
          <motion.div
            className="flex flex-col items-center justify-center min-h-[60vh]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <img
              src={noDataIllustration}
              alt="No courses found"
              className="w-64 h-64 mb-6"
            />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              {searchInput ? 'No courses found' : 'No courses yet'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-center max-w-md">
              {searchInput
                ? 'No courses match your search. Try different keywords.'
                : 'Get started by creating your first course.'}
            </p>
            {searchInput ? (
              <Button variant="outline" onClick={handleClearSearch}>
                Clear Search
              </Button>
            ) : (
              <Button
                leftIcon={<Plus className="h-5 w-5" />}
                to="/center/courses/add"
              >
                Add Course
              </Button>
            )}
          </motion.div>
        )}

        {/* Courses Grid */}
        <AnimatePresence mode="wait">
          {!loading && !error && filteredCourses.length > 0 && (
            <motion.div
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredCourses.map((course) => (
                <motion.div
                  key={course.id}
                  className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => handleRowClick(course.id)}
                  whileHover={{ y: -4 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                        {course.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {course.subject?.name || 'No Subject'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => handleRowClick(course.id)}
                        className="p-2 text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-400 transition-colors"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(course)}
                        className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {course.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                      {course.description}
                    </p>
                  )}

                  <div className="space-y-2 text-sm">
                    {course.teacher && (
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <GraduationCap className="h-4 w-4" />
                        <span>{course.teacher}</span>
                      </div>
                    )}
                    {course.start_date && (
                      <div className="text-gray-600 dark:text-gray-400">
                        Start: {new Date(course.start_date).toLocaleDateString()}
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-500">
                      <Eye className="h-4 w-4" />
                      <span>{Math.floor(Math.random() * 200 + 50)} views</span>
                    </div>
                  </div>

                  {course.status && (
                    <div className="mt-4">
                      <span
                        className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                          course.status === 'available'
                            ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400'
                        }`}
                      >
                        {course.status}
                      </span>
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={deleteModal.open}
          onClose={closeDeleteModal}
          title="Delete Course?"
        >
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              Are you sure you want to delete "{deleteModal.course?.title}"? This action cannot be undone.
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
