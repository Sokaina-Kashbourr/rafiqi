import { useState, useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button, Skeleton } from '@/components/common'
import { ArrowLeft, Building2 } from 'lucide-react'
import { adminCenterService } from '@/services/adminCenterService'
import { useToast } from '@/context/ToastContext'
import type { Center } from '@/types/auth.types'

export default function EditCenter() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [center, setCenter] = useState<Center | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    location: '',
    phone_number: '',
    description: '',
    status: 'pending' as 'pending' | 'approve' | 'blocked',
  })
  const [errors, setErrors] = useState<{
    name?: string
    username?: string
    email?: string
    location?: string
    phone_number?: string
  }>({})

  const lastFetchedIdRef = useRef<string | null>(null)

  useEffect(() => {
    if (!id) return
    if (lastFetchedIdRef.current === id) return
    lastFetchedIdRef.current = id

    const fetchCenter = async () => {
      try {
        setFetching(true)
        const data = await adminCenterService.getCenterById(Number(id))
        setCenter(data)
        setFormData({
          name: data.name || '',
          username: data.username || '',
          email: data.email || '',
          location: data.location || data.center?.location || '',
          phone_number: data.phone_number || data.center?.phone_number || '',
          description: data.description || data.center?.description || '',
          status: (data.status as 'pending' | 'approve' | 'blocked') || 'pending',
        })
      } catch (error: unknown) {
        console.error('Error fetching center:', error)
        showToast('Failed to load center. Please try again.', 'error')
        navigate('/admin/centers')
      } finally {
        setFetching(false)
      }
    }

    fetchCenter()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!id) return

    setErrors({})

    // Only validate status since other fields are disabled and cannot be changed
    // This is an edit form, so we only need to validate what can be changed
    if (!formData.status) {
      showToast('Please select a status', 'error')
      return
    }

    try {
      setLoading(true)
      // Update status if it changed
      const originalStatus = center?.status
      if (formData.status !== originalStatus) {
        await adminCenterService.updateCenterStatus(Number(id), formData.status)
        showToast('Center status updated successfully', 'success')
        navigate('/admin/centers')
      } else {
        // Status didn't change
        showToast('No changes to save', 'info')
      }
    } catch (error: unknown) {
      console.error('Error updating center:', error)
      const errorMessage =
        error instanceof Error && 'response' in error
          ? (error as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined
      showToast(errorMessage || 'Failed to update center. Please try again.', 'error')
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

  if (!center) {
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
            onClick={() => navigate('/admin/centers')}
          >
            Back
          </Button>
          <div className="flex items-center gap-3">
            <Building2 className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tighter text-gray-900 dark:text-gray-100">
              Edit Center
            </h1>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden w-full">
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Status - Quick Actions */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Status <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, status: 'pending' })}
                  className={`flex-1 min-w-[120px] px-4 py-3 rounded-lg font-medium transition-all cursor-pointer ${
                    formData.status === 'pending'
                      ? 'bg-yellow-500 dark:bg-yellow-600 text-white shadow-md'
                      : 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 border-2 border-yellow-300 dark:border-yellow-700 hover:bg-yellow-100 dark:hover:bg-yellow-900/30'
                  }`}
                >
                  Pending
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, status: 'approve' })}
                  className={`flex-1 min-w-[120px] px-4 py-3 rounded-lg font-medium transition-all cursor-pointer ${
                    formData.status === 'approve'
                      ? 'bg-green-500 dark:bg-green-600 text-white shadow-md'
                      : 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-2 border-green-300 dark:border-green-700 hover:bg-green-100 dark:hover:bg-green-900/30'
                  }`}
                >
                  Approved
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, status: 'blocked' })}
                  className={`flex-1 min-w-[120px] px-4 py-3 rounded-lg font-medium transition-all cursor-pointer ${
                    formData.status === 'blocked'
                      ? 'bg-red-500 dark:bg-red-600 text-white shadow-md'
                      : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-2 border-red-300 dark:border-red-700 hover:bg-red-100 dark:hover:bg-red-900/30'
                  }`}
                >
                  Blocked
                </button>
              </div>
            </div>

            {/* Center Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Center Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                placeholder="Enter center name"
                disabled
                readOnly
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Center name cannot be changed
              </p>
            </div>

            {/* Username */}
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Username
              </label>
              <input
                type="text"
                id="username"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                placeholder="Enter username"
                disabled
                readOnly
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Username cannot be changed
              </p>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100 cursor-not-allowed"
                placeholder="Enter email address"
                disabled
                readOnly
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Email cannot be changed
              </p>
            </div>

            {/* Location */}
            <div>
              <label
                htmlFor="location"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Location
              </label>
              <input
                type="text"
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                placeholder="Enter location"
                disabled
                readOnly
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Location can be updated by the center through their profile
              </p>
            </div>

            {/* Phone Number */}
            <div>
              <label
                htmlFor="phone_number"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Phone Number
              </label>
              <input
                type="tel"
                id="phone_number"
                value={formData.phone_number}
                onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                placeholder="Enter phone number"
                disabled
                readOnly
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Phone number can be updated by the center through their profile
              </p>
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
                placeholder="Enter center description (optional)"
                disabled
              />
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Description can be updated by the center through their profile
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/centers')}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button type="submit" variant="yellow" isLoading={loading}>
                Update Status
              </Button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}

