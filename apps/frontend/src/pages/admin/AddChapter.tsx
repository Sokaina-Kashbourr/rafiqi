import { useState, useEffect, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button, Skeleton } from '@/components/common'
import { ArrowLeft, FileText } from 'lucide-react'
import { adminChapterService } from '@/services/adminChapterService'
import { adminSubjectService } from '@/services/adminSubjectService'
import { useToast } from '@/context/ToastContext'
import type { Subject } from '@/types/subject.types'

export default function AddChapter() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const subjectIdParam = searchParams.get('subjectId')
  const { showToast } = useToast()
  const [loading, setLoading] = useState(false)
  const [fetchingSubjects, setFetchingSubjects] = useState(true)
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [formData, setFormData] = useState({
    subjectId: subjectIdParam ? Number(subjectIdParam) : 0,
    order: 1,
    title: '',
    description: '',
  })
  const [errors, setErrors] = useState<{
    subjectId?: string
    order?: string
    title?: string
  }>({})
  const hasFetchedSubjectsRef = useRef(false)

  useEffect(() => {
    if (hasFetchedSubjectsRef.current) return
    hasFetchedSubjectsRef.current = true

    const fetchSubjects = async () => {
      try {
        setFetchingSubjects(true)
        const data = await adminSubjectService.getAllSubjects()
        setSubjects(data)
        if (data.length > 0 && !subjectIdParam) {
          setFormData((prev) => ({ ...prev, subjectId: data[0].id }))
        }
      } catch (error: unknown) {
        console.error('Error fetching subjects:', error)
        showToast('Failed to load subjects. Please try again.', 'error')
      } finally {
        setFetchingSubjects(false)
      }
    }

    fetchSubjects()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    // Validation
    const newErrors: {
      subjectId?: string
      order?: string
      title?: string
    } = {}
    if (!formData.subjectId || formData.subjectId === 0) {
      newErrors.subjectId = 'Subject is required'
    }
    if (!formData.order || formData.order < 1) {
      newErrors.order = 'Order must be at least 1'
    }
    if (!formData.title.trim()) {
      newErrors.title = 'Chapter title is required'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    try {
      setLoading(true)
      await adminChapterService.createChapter(formData.subjectId, {
        order: formData.order,
        title: formData.title.trim(),
        description: formData.description.trim() || undefined,
      })
      showToast('Chapter created successfully', 'success')
      navigate(`/admin/chapters?subjectId=${formData.subjectId}`)
    } catch (error: unknown) {
      console.error('Error creating chapter:', error)
      const errorMessage =
        error instanceof Error && 'response' in error
          ? (error as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined
      showToast(errorMessage || 'Failed to create chapter. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }


  return (
    <DashboardLayout userRole="admin">
      <div className="w-full space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            leftIcon={<ArrowLeft className="h-5 w-5" />}
            onClick={() => navigate(`/admin/chapters${subjectIdParam ? `?subjectId=${subjectIdParam}` : ''}`)}
          >
            Back
          </Button>
          <div className="flex items-center gap-3">
            <FileText className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tighter text-gray-900 dark:text-gray-100">
              Add New Chapter
            </h1>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden w-full">
          {fetchingSubjects ? (
            <div className="p-6 space-y-6">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
          ) : (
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

              {/* Order */}
              <div>
                <label
                  htmlFor="order"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Order <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="order"
                  min="1"
                  value={formData.order}
                  onChange={(e) =>
                    setFormData({ ...formData, order: Number(e.target.value) })
                  }
                  className={`w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                    errors.order
                      ? 'border-red-500 dark:border-red-500'
                      : 'border-gray-300 dark:border-gray-700'
                  }`}
                  placeholder="Enter chapter order"
                />
                {errors.order && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.order}</p>
                )}
              </div>

              {/* Title */}
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Chapter Title <span className="text-red-500">*</span>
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
                  placeholder="Enter chapter title"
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
                  placeholder="Enter chapter description (optional)"
                />
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    navigate(`/admin/chapters${subjectIdParam ? `?subjectId=${subjectIdParam}` : ''}`)
                  }
                  disabled={loading}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="yellow" isLoading={loading}>
                  Create Chapter
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
