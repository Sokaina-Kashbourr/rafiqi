import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Skeleton, EmptyState, Button } from '@/components/common'
import { centerService } from '@/services/centerService'
import { routes } from '@/constants/routes'
import { useDebounce } from '@/hooks/useDebounce'
import type { CenterData } from '@/types/course.types'
import { Building2, MapPin, Phone, Mail, Search, X } from 'lucide-react'
import noDataIllustration from '@/assets/images/undraw_no-data_ig65.svg'

export default function StudentCenters() {
  const navigate = useNavigate()
  const [centers, setCenters] = useState<CenterData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const debouncedSearch = useDebounce(searchQuery, 300)
  const hasFetchedRef = useRef(false)
  const isInitialMount = useRef(true)
  const previousSearchRef = useRef<string>('')

  useEffect(() => {
    // One-time guard to prevent duplicate API calls on initial mount
    const isSearching = debouncedSearch && debouncedSearch.trim() !== ''
    const wasSearching = previousSearchRef.current && previousSearchRef.current.trim() !== ''
    const isClearingSearch = wasSearching && !isSearching
    
    // For initial load (no search), use the guard
    // But allow fetch if we're clearing a search
    if (!isSearching && hasFetchedRef.current && !isClearingSearch) {
      previousSearchRef.current = debouncedSearch
      return
    }
    
    // For searches, allow them but don't set the guard
    if (!isSearching && !isClearingSearch) {
      hasFetchedRef.current = true
    }

    const fetchCenters = async () => {
      try {
        // Only show full-page loading on initial mount
        if (isInitialMount.current && !isSearching) {
          setLoading(true)
          isInitialMount.current = false
        }
        
        const data = await centerService.getAllCenters(debouncedSearch || undefined)
        setCenters(data)
        setError(null)
      } catch (err) {
        console.error('Error fetching centers:', err)
        setError('Failed to load centers. Please try again.')
        if (!isSearching) {
          hasFetchedRef.current = false // Reset on error to allow retry
        }
      } finally {
        setLoading(false)
      }
    }

    fetchCenters()
    previousSearchRef.current = debouncedSearch
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch])

  const handleCenterClick = (center: Center) => {
    navigate(routes.student.centerDetail(center.id))
  }

  if (loading) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="w-full max-w-6xl mx-auto">
          {/* Header Skeleton */}
          <div className="mb-8">
            <Skeleton variant="text" width="200px" height="48px" className="mb-2" />
            <Skeleton variant="text" width="300px" height="24px" />
          </div>
          {/* Search Skeleton */}
          <div className="mb-6">
            <Skeleton variant="text" width="100%" height="40px" />
          </div>
          {/* Centers Grid Skeleton */}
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
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="flex items-center justify-center h-64">
          <p className="text-red-500">{error}</p>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
      <div className="w-full max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-gray-900 dark:text-gray-100 mb-2">
            Learning Centers
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Browse available learning centers and their courses
          </p>
          
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search centers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                title="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <p className="text-gray-500 dark:text-gray-400">Loading centers...</p>
          </div>
        ) : error ? (
          <div className="flex items-center justify-center h-64">
            <p className="text-red-500">{error}</p>
          </div>
        ) : (
          <div className="relative">
            {centers.length === 0 ? (
              <EmptyState
                className="py-12"
                title={debouncedSearch ? 'No centers found' : 'No centers available'}
                description={
                  debouncedSearch
                    ? 'Try a different keyword or clear the search.'
                    : 'Centers will appear here once they are added.'
                }
                illustration={noDataIllustration}
                action={
                  debouncedSearch ? (
                    <Button variant="outline" onClick={() => setSearchQuery('')}>
                      Clear search
                    </Button>
                  ) : undefined
                }
              />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {centers.map((center) => (
              <div
                key={center.id}
                onClick={() => handleCenterClick(center)}
                className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20 rounded-lg">
                    <Building2 className="h-6 w-6 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
                  </div>
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100">
                    {(center as any).user?.name || center.name || 'Unnamed Center'}
                  </h3>
                </div>
                {center.description && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4">
                    {center.description}
                  </p>
                )}
                <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  {center.location && (
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{center.location}</span>
                    </div>
                  )}
                  {center.phone_number && (
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>{center.phone_number}</span>
                    </div>
                  )}
                  {center.email && (
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span>{center.email}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
              </div>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
