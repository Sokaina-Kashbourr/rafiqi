import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { centerService } from '@/services/centerService'
import { routes } from '@/constants/routes'
import { useDebounce } from '@/hooks/useDebounce'
import type { Center } from '@/types/course.types'
import { Building2, MapPin, Phone, Mail, Search } from 'lucide-react'
import noDataIllustration from '@/assets/images/undraw_no-data_ig65.svg'

export default function StudentCenters() {
  const navigate = useNavigate()
  const [centers, setCenters] = useState<Center[]>([])
  const [loading, setLoading] = useState(true)
  const [searchLoading, setSearchLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const debouncedSearch = useDebounce(searchQuery, 300)
  const isInitialMount = useRef(true)

  useEffect(() => {
    const fetchCenters = async () => {
      try {
        // Only show full-page loading on initial mount
        if (isInitialMount.current) {
          setLoading(true)
          isInitialMount.current = false
        } else {
          // Show search loading overlay on cards only
          setSearchLoading(true)
        }
        
        const data = await centerService.getAllCenters(debouncedSearch || undefined)
        setCenters(data)
        setError(null)
      } catch (err) {
        console.error('Error fetching centers:', err)
        setError('Failed to load centers. Please try again.')
      } finally {
        setLoading(false)
        setSearchLoading(false)
      }
    }

    fetchCenters()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch])

  const handleCenterClick = (center: Center) => {
    navigate(routes.student.centerDetail(center.id))
  }

  if (loading) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500 dark:text-gray-400">Loading centers...</p>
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
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search centers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rafiq-blue-500 focus:border-transparent"
            />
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
            {searchLoading && (
              <div className="absolute inset-0 bg-white/70 dark:bg-gray-950/70 backdrop-blur-sm z-10 flex items-center justify-center rounded-lg min-h-[200px]">
                <p className="text-gray-500 dark:text-gray-400">Searching...</p>
              </div>
            )}
            {centers.length === 0 ? (
              <div className="text-center py-16">
                <motion.img
                  src={noDataIllustration}
                  alt="No centers found"
                  className="w-64 h-64 mx-auto mb-6"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    y: [0, -10, 0], // Floating animation
                  }}
                  transition={{ 
                    opacity: { duration: 0.6 },
                    scale: { duration: 0.6 },
                    y: {
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }}
                />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  No Centers Found
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-lg">
                  We couldn't find any learning centers matching your search.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {centers.map((center) => {
              const centerName = (center as any).user?.name || center.name || 'Unnamed Center'
              const centerInitials = centerName
                .split(' ')
                .map((word: string) => word[0])
                .join('')
                .toUpperCase()
                .slice(0, 2)
              
              return (
              <div
                key={center.id}
                onClick={() => handleCenterClick(center)}
                className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-4">
                  {center.img_url ? (
                    <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                      <img
                        src={center.img_url}
                        alt={centerName}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Replace with placeholder on error
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          const parent = target.parentElement
                          if (parent) {
                            parent.innerHTML = `<div class="w-full h-full rounded-full flex items-center justify-center font-semibold text-gray-700 dark:text-gray-800 text-sm bg-yellow-200 dark:bg-yellow-300">${centerInitials}</div>`
                          }
                        }}
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-full flex items-center justify-center font-semibold text-gray-700 dark:text-gray-800 text-sm bg-yellow-200 dark:bg-yellow-300 shadow-sm flex-shrink-0">
                      {centerInitials}
                    </div>
                  )}
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100">
                    {centerName}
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
            )
            })}
              </div>
            )}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
