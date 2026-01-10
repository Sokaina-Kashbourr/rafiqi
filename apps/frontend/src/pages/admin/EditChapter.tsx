import { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button, Skeleton } from '@/components/common'
import { ArrowLeft, FileText } from 'lucide-react'
import { adminChapterService, type ChapterWithSubject } from '@/services/adminChapterService'
import { useToast } from '@/context/ToastContext'

export default function EditChapter() {
  const { subjectId, chapterId } = useParams<{ subjectId: string; chapterId: string }>()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [chapter, setChapter] = useState<ChapterWithSubject | null>(null)
  const [formData, setFormData] = useState({
    order: 1,
    title: '',
    description: '',
  })
  const [errors, setErrors] = useState<{
    order?: string
    title?: string
  }>({})
  const lastFetchedIdsRef = useRef<{ subjectId: string | null; chapterId: string | null }>({
    subjectId: null,
    chapterId: null,
  })

  useEffect(() => {
    if (!subjectId || !chapterId) return
    if (
      lastFetchedIdsRef.current.subjectId === subjectId &&
      lastFetchedIdsRef.current.chapterId === chapterId
    ) {
      return
    }
    lastFetchedIdsRef.current = { subjectId, chapterId }

    const fetchChapter = async () => {
      try {
        setFetching(true)
        const data = await adminChapterService.getChapterById(Number(subjectId), Number(chapterId))
        setChapter(data)
        setFormData({
          order: data.order || 1,
          title: data.title || '',
          description: data.description || '',
        })
      } catch (error: unknown) {
        console.error('Error fetching chapter:', error)
        showToast('Failed to load chapter. Please try again.', 'error')
        navigate(`/admin/chapters${searchParams.get('subjectId') ? `?subjectId=${searchParams.get('subjectId')}` : ''}`)
      } finally {
        setFetching(false)
      }
    }

    fetchChapter()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectId, chapterId])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!subjectId || !chapterId) return

    setErrors({})

    // Validation
    const newErrors: { order?: string; title?: string } = {}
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
      await adminChapterService.updateChapter(Number(subjectId), Number(chapterId), {
        order: formData.order,
        title: formData.title.trim(),
        description: formData.description.trim() || undefined,
      })
      showToast('Chapter updated successfully', 'success')
      navigate(`/admin/chapters${searchParams.get('subjectId') ? `?subjectId=${searchParams.get('subjectId')}` : ''}`)
    } catch (error: unknown) {
      console.error('Error updating chapter:', error)
      const errorMessage =
        error instanceof Error && 'response' in error
          ? (error as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined
      showToast(errorMessage || 'Failed to update chapter. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }


  if (fetching) {
    return (
      <DashboardLayout userRole="admin">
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

  if (!chapter) {
    return null
  }

  return (
    <DashboardLayout userRole="admin">
      <div className="w-full space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            leftIcon={<ArrowLeft className="h-5 w-5" />}
            onClick={() =>
              navigate(`/admin/chapters${searchParams.get('subjectId') ? `?subjectId=${searchParams.get('subjectId')}` : ''}`)
            }
          >
            Back
          </Button>
          <div className="flex items-center gap-3">
            <FileText className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tighter text-gray-900 dark:text-gray-100">
              Edit Chapter
            </h1>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden w-full">
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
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
                onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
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
                  navigate(`/admin/chapters${searchParams.get('subjectId') ? `?subjectId=${searchParams.get('subjectId')}` : ''}`)
                }
                disabled={loading}
              >
                Cancel
              </Button>
              <Button type="submit" variant="yellow" isLoading={loading}>
                Update Chapter
              </Button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}
