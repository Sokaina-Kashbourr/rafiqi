import { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button, Skeleton, Modal } from '@/components/common'
import CenterTable from '@/components/admin/CenterTable'
import {
  Search,
  Plus,
  X,
  Building2,
  CheckCircle,
  XCircle,
  Sparkles,
  Clock,
} from 'lucide-react'
import { adminCenterService } from '@/services/adminCenterService'
import { useToast } from '@/context/ToastContext'
import type { Center } from '@/types/auth.types'
import noDataIllustration from '@/assets/images/undraw_no-data_ig65.svg'

export default function AdminCenters() {
  const { showToast } = useToast()
  const [centers, setCenters] = useState<Center[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchInput, setSearchInput] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; center: Center | null }>({
    open: false,
    center: null,
  })
  const [deleting, setDeleting] = useState(false)
  const hasFetchedRef = useRef(false)

  useEffect(() => {
    if (hasFetchedRef.current) return
    hasFetchedRef.current = true

    const fetchCenters = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await adminCenterService.getAllCenters()
        setCenters(data)
      } catch (err: unknown) {
        console.error('Error fetching centers:', err)
        const errorMessage = err instanceof Error && 'response' in err 
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message 
          : undefined
        setError(errorMessage || 'Failed to load centers. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchCenters()
  }, [])

  // Calculate stats
  const centerStats = useMemo(() => {
    const total = centers.length
    const approved = centers.filter((c) => c.status === 'approve').length
    const pending = centers.filter((c) => c.status === 'pending' || !c.status).length
    const blocked = centers.filter((c) => c.status === 'blocked').length

    return { total, approved, pending, blocked }
  }, [centers])

  // Filter centers
  const filteredCenters = useMemo(() => {
    let filtered = centers

    // Status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter((center) => {
        if (statusFilter === 'none') {
          return !center.status || center.status === 'pending'
        }
        return center.status === statusFilter
      })
    }

    // Search filter
    if (searchInput.trim()) {
      const query = searchInput.toLowerCase()
      filtered = filtered.filter(
        (center) =>
          center.name?.toLowerCase().includes(query) ||
          center.username?.toLowerCase().includes(query) ||
          center.email?.toLowerCase().includes(query) ||
          center.location?.toLowerCase().includes(query) ||
          center.center?.location?.toLowerCase().includes(query) ||
          center.phone_number?.toLowerCase().includes(query) ||
          center.center?.phone_number?.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [centers, statusFilter, searchInput])

  // Stats cards configuration
  const stats = [
    {
      label: 'Total Centers',
      value: centerStats.total,
      icon: Building2,
      color: 'text-rafiq-blue-600 dark:text-rafiq-blue-400',
      bgColor: 'bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20',
      filterKey: null,
    },
    {
      label: 'Approved',
      value: centerStats.approved,
      icon: CheckCircle,
      color: 'text-rafiq-green-600 dark:text-rafiq-green-400',
      bgColor: 'bg-rafiq-green-50 dark:bg-rafiq-green-900/20',
      filterKey: 'approve',
    },
    {
      label: 'Pending',
      value: centerStats.pending,
      icon: Clock,
      color: 'text-rafiq-orange-600 dark:text-rafiq-orange-400',
      bgColor: 'bg-rafiq-orange-50 dark:bg-rafiq-orange-900/20',
      filterKey: 'pending',
    },
    {
      label: 'Blocked',
      value: centerStats.blocked,
      icon: XCircle,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      filterKey: 'blocked',
    },
  ]

  const handleDeleteClick = (center: Center) => {
    setDeleteModal({ open: true, center })
  }

  const closeDeleteModal = () => {
    setDeleteModal({ open: false, center: null })
  }

  const handleConfirmDelete = async () => {
    if (!deleteModal.center) return
    setDeleting(true)
    try {
      await adminCenterService.deleteCenter(deleteModal.center.id)
      setCenters(centers.filter((c) => c.id !== deleteModal.center!.id))
      showToast(`"${deleteModal.center.name}" deleted successfully`, 'success')
      closeDeleteModal()
    } catch (err) {
      showToast('Failed to delete center', 'error')
    } finally {
      setDeleting(false)
    }
  }

  const handleClearSearch = () => {
    setSearchInput('')
    setStatusFilter('all')
  }

  const handleStatusFilter = (status: string) => {
    setStatusFilter(status)
    setSearchInput('')
  }

  const isFiltered = searchInput.trim() || statusFilter !== 'all'

  return (
    <DashboardLayout userRole="admin" userName="Admin Name Here" userPlan="Admin Plan">
      <div className="w-full space-y-6">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className={`bg-white dark:bg-gray-900 rounded-xl border-2 p-4 shadow-sm transition-all hover:shadow-md ${
                stat.filterKey && statusFilter === stat.filterKey
                  ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                  : 'border-gray-200 dark:border-gray-800'
              } ${stat.filterKey ? 'cursor-pointer' : 'cursor-default'}`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => stat.filterKey && handleStatusFilter(stat.filterKey)}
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
              Centers
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search centers..."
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
              to="/admin/centers/add"
            >
              Add Center
            </Button>
          </div>
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Filter by Status:
          </label>
          <select
            value={statusFilter}
            onChange={(e) => handleStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
          >
            <option value="all">All Centers</option>
            <option value="approve">Approved</option>
            <option value="pending">Pending</option>
            <option value="blocked">Blocked</option>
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
              {statusFilter !== 'all' ? (
                <>
                  Showing <strong>
                    {statusFilter === 'approve' ? 'Approved' : statusFilter === 'pending' ? 'Pending' : 'Blocked'}
                  </strong> centers
                </>
              ) : (
                <>
                  Results for "<strong>{searchInput}</strong>"
                </>
              )}{' '}
              ({filteredCenters.length} found)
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
            <p className="text-red-600 dark:text-red-400 mb-4">Error loading centers: {error}</p>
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
        {!loading && !error && filteredCenters.length === 0 && (
          <motion.div
            className="flex flex-col items-center justify-center py-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <img
              src={noDataIllustration}
              alt="No centers found"
              className="w-64 h-64 mb-6"
            />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
              {isFiltered ? 'No centers found' : 'No centers yet'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 text-center max-w-md">
              {isFiltered
                ? 'No centers match your search. Try different keywords or clear filters.'
                : 'Get started by adding your first center.'}
            </p>
            {isFiltered ? (
              <Button variant="outline" onClick={handleClearSearch}>
                Clear Filters
              </Button>
            ) : (
              <Button
                leftIcon={<Plus className="h-5 w-5" />}
                to="/admin/centers/add"
              >
                Add Center
              </Button>
            )}
          </motion.div>
        )}

        {/* Centers Table */}
        <AnimatePresence mode="wait">
          {!loading && !error && filteredCenters.length > 0 && (
            <motion.div
              key="table"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden w-full">
                <CenterTable centers={filteredCenters} onDelete={handleDeleteClick} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={deleteModal.open}
          onClose={closeDeleteModal}
          title="Delete Center?"
        >
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              Are you sure you want to delete{' '}
              <strong>"{deleteModal.center?.name}"</strong>? This action cannot be undone.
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
