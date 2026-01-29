import { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button, Skeleton } from '@/components/common'
import { ArrowLeft, GraduationCap } from 'lucide-react'
import { centerCourseService } from '@/services/centerCourseService'
import { centerSubjectService } from '@/services/centerSubjectService'
import { useToast } from '@/context/ToastContext'
import type { Course } from '@/types/course.types'
import type { Subject } from '@/types/subject.types'

export default function EditCourse() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [fetchingSubjects, setFetchingSubjects] = useState(true)
  const [course, setCourse] = useState<Course | null>(null)
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [formData, setFormData] = useState({
    subjectId: 0,
    title: '',
    description: '',
    teacher: '',
    start_date: '',
    end_date: '',
    status: 'available' as 'available' | 'done',
  })
  const [errors, setErrors] = useState<{
    subjectId?: string
    title?: string
    teacher?: string
    start_date?: string
  }>({})
  const hasFetchedSubjectsRef = useRef(false)

  useEffect(() => {
    if (hasFetchedSubjectsRef.current) return
    hasFetchedSubjectsRef.current = true

    const fetchSubjects = async () => {
      try {
        setFetchingSubjects(true)
        const data = await centerSubjectService.getAllSubjects()
        setSubjects(data)
      } catch (error: unknown) {
        console.error('Error fetching subjects:', error)
        showToast('Failed to load subjects. Please try again.', 'error')
      } finally {
        setFetchingSubjects(false)
      }
    }

    fetchSubjects()
  }, [showToast])

  const lastFetchedIdRef = useRef<string | null>(null)

  useEffect(() => {
    if (!id) return
    if (lastFetchedIdRef.current === id) return
    lastFetchedIdRef.current = id

    const fetchCourse = async () => {
      try {
        setFetching(true)
        const data = await centerCourseService.getCourseById(Number(id))
        setCourse(data)
        setFormData({
          subjectId: data.subject_id || 0,
          title: data.title || '',
          description: data.description || '',
          teacher: data.teacher || '',
          start_date: data.start_date ? data.start_date.split('T')[0] : '',
          end_date: data.end_date ? data.end_date.split('T')[0] : '',
          status: (data.status as 'available' | 'done') || 'available',
        })
      } catch (error: unknown) {
        console.error('Error fetching course:', error)
        showToast('Failed to load course. Please try again.', 'error')
        navigate('/center/courses')
      } finally {
        setFetching(false)
      }
    }

    fetchCourse()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!id) return

    setErrors({})

    // Validation
    const newErrors: {
      subjectId?: string
      title?: string
      teacher?: string
      start_date?: string
    } = {}
    if (!formData.subjectId || formData.subjectId === 0) {
      newErrors.subjectId = 'Subject is required'
    }
    if (!formData.title.trim()) {
      newErrors.title = 'Course title is required'
    }
    if (!formData.teacher.trim()) {
      newErrors.teacher = 'Teacher name is required'
    }
    if (!formData.start_date) {
      newErrors.start_date = 'Start date is required'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    try {
      setLoading(true)
      await centerCourseService.updateCourse(Number(id), {
        subject_id: formData.subjectId,
        title: formData.title.trim(),
        description: formData.description.trim() || undefined,
        teacher: formData.teacher.trim(),
        start_date: formData.start_date,
        end_date: formData.end_date || undefined,
        status: formData.status,
      })
      showToast('Course updated successfully', 'success')
      navigate('/center/courses')
    } catch (error: unknown) {
      console.error('Error updating course:', error)
      const errorMessage =
        error instanceof Error && 'response' in error
          ? (error as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined
      showToast(errorMessage || 'Failed to update course. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  if (fetching || fetchingSubjects) {
    return (
      <DashboardLayout userRole="center">
        <div className="w-full space-y-6">
          <Skeleton className="h-10 w-64" />
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm p-6 space-y-6">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (!course) {
    return null
  }

  return (
    <DashboardLayout userRole="center">
      <div className="w-full space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            leftIcon={<ArrowLeft className="h-5 w-5" />}
            onClick={() => navigate('/center/courses')}
          >
            Back
          </Button>
          <div className="flex items-center gap-3">
            <GraduationCap className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tighter text-gray-900 dark:text-gray-100">
              Edit Course
            </h1>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden w-full">
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Subject Selection */}
            <div>
              <label
                htmlFor="subjectId"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Subject <span className="text-red-500">*</span>
              </label>
              <select
                id="subjectId"
                value={formData.subjectId}
                onChange={(e) =>
                  setFormData({ ...formData, subjectId: Number(e.target.value) })
                }
                className={`w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                  errors.subjectId
                    ? 'border-red-500 dark:border-red-500'
                    : 'border-gray-300 dark:border-gray-700'
                }`}
              >
                <option value={0}>Select a subject</option>
                {subjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.name} ({subject.stream?.name || 'No Stream'})
                  </option>
                ))}
              </select>
              {errors.subjectId && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.subjectId}</p>
              )}
            </div>

            {/* Title */}
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Course Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className={`w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                  errors.title
                    ? 'border-red-500 dark:border-red-500'
                    : 'border-gray-300 dark:border-gray-700'
                }`}
                placeholder="Enter course title"
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.title}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Description
              </label>
              <textarea
                id="description"
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none"
                placeholder="Enter course description (optional)"
              />
            </div>

            {/* Teacher */}
            <div>
              <label
                htmlFor="teacher"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Teacher Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="teacher"
                value={formData.teacher}
                onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
                className={`w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                  errors.teacher
                    ? 'border-red-500 dark:border-red-500'
                    : 'border-gray-300 dark:border-gray-700'
                }`}
                placeholder="Enter teacher name"
              />
              {errors.teacher && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.teacher}</p>
              )}
            </div>

            {/* Start Date */}
            <div>
              <label
                htmlFor="start_date"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Start Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="start_date"
                value={formData.start_date}
                onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                className={`w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                  errors.start_date
                    ? 'border-red-500 dark:border-red-500'
                    : 'border-gray-300 dark:border-gray-700'
                }`}
              />
              {errors.start_date && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.start_date}</p>
              )}
            </div>

            {/* End Date */}
            <div>
              <label
                htmlFor="end_date"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                End Date
              </label>
              <input
                type="date"
                id="end_date"
                value={formData.end_date}
                onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                min={formData.start_date}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              />
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Status
              </label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, status: 'available' })}
                  className={`flex-1 px-4 py-2.5 rounded-lg border-2 font-medium transition-all ${
                    formData.status === 'available'
                      ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                      : 'border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:border-green-400'
                  }`}
                >
                  Available
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, status: 'done' })}
                  className={`flex-1 px-4 py-2.5 rounded-lg border-2 font-medium transition-all ${
                    formData.status === 'done'
                      ? 'border-gray-500 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                      : 'border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:border-gray-400'
                  }`}
                >
                  Done
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/center/courses')}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button type="submit" variant="yellow" isLoading={loading}>
                Update Course
              </Button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}
