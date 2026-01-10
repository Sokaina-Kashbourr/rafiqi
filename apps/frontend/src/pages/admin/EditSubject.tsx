import { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button, Skeleton } from '@/components/common'
import { ArrowLeft, Sparkles } from 'lucide-react'
import { adminSubjectService } from '@/services/adminSubjectService'
import { useToast } from '@/context/ToastContext'
import type { Subject } from '@/types/subject.types'

export default function EditSubject() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [subject, setSubject] = useState<Subject | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    stream: 'science' as 'science' | 'literature',
  })
  const [errors, setErrors] = useState<{ name?: string; stream?: string }>({})
  const lastFetchedIdRef = useRef<string | null>(null)

  useEffect(() => {
    if (!id) return
    if (lastFetchedIdRef.current === id) return
    lastFetchedIdRef.current = id

    const fetchSubject = async () => {
      try {
        setFetching(true)
        const data = await adminSubjectService.getSubjectById(Number(id))
        setSubject(data)
        setFormData({
          name: data.name || '',
          stream: (data.stream?.name as 'science' | 'literature') || 'science',
        })
      } catch (error: unknown) {
        console.error('Error fetching subject:', error)
        showToast('Failed to load subject. Please try again.', 'error')
        navigate('/admin/subjects')
      } finally {
        setFetching(false)
      }
    }

    fetchSubject()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!id) return

    setErrors({})

    // Validation
    const newErrors: { name?: string; stream?: string } = {}
    if (!formData.name.trim()) {
      newErrors.name = 'Subject name is required'
    }
    if (!formData.stream) {
      newErrors.stream = 'Stream is required'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    try {
      setLoading(true)
      await adminSubjectService.updateSubject(Number(id), {
        name: formData.name.trim(),
        stream: formData.stream,
      })
      showToast('Subject updated successfully', 'success')
      navigate('/admin/subjects')
    } catch (error: unknown) {
      console.error('Error updating subject:', error)
      const errorMessage =
        error instanceof Error && 'response' in error
          ? (error as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined
      showToast(errorMessage || 'Failed to update subject. Please try again.', 'error')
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
            <Skeleton className="h-12 w-32 ml-auto" />
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (!subject) {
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
            onClick={() => navigate('/admin/subjects')}
          >
            Back
          </Button>
          <div className="flex items-center gap-3">
            <Sparkles className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tighter text-gray-900 dark:text-gray-100">
              Edit Subject
            </h1>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden w-full">
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Subject Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Subject Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                  errors.name
                    ? 'border-red-500 dark:border-red-500'
                    : 'border-gray-300 dark:border-gray-700'
                }`}
                placeholder="Enter subject name"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.name}</p>
              )}
            </div>

            {/* Stream Selection */}
            <div>
              <label
                htmlFor="stream"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Stream <span className="text-red-500">*</span>
              </label>
              <select
                id="stream"
                value={formData.stream}
                onChange={(e) =>
                  setFormData({ ...formData, stream: e.target.value as 'science' | 'literature' })
                }
                className={`w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                  errors.stream
                    ? 'border-red-500 dark:border-red-500'
                    : 'border-gray-300 dark:border-gray-700'
                }`}
              >
                <option value="science">Science</option>
                <option value="literature">Literature</option>
              </select>
              {errors.stream && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.stream}</p>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/subjects')}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button type="submit" variant="yellow" isLoading={loading}>
                Update Subject
              </Button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}
