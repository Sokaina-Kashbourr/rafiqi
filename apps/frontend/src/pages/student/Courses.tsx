import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Skeleton } from '@/components/common'
import CourseList from '@/components/courses/CourseList'
import { courseService } from '@/services/courseService'
import { routes } from '@/constants/routes'
import { useDebounce } from '@/hooks/useDebounce'
import { Search } from 'lucide-react'
import type { Course } from '@/types/course.types'

export default function StudentCourses() {
  const navigate = useNavigate()
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [searchLoading, setSearchLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const debouncedSearch = useDebounce(searchQuery, 300)
  const hasFetchedRef = useRef(false)
  const isInitialMount = useRef(true)

  useEffect(() => {
    // One-time guard to prevent duplicate API calls on initial mount
    const isSearching = debouncedSearch && debouncedSearch.trim() !== ''
    
    // For initial load (no search), use the guard
    if (!isSearching && hasFetchedRef.current) return
    
    // For searches, allow them but don't set the guard
    if (!isSearching) {
      hasFetchedRef.current = true
    }

    const fetchCourses = async () => {
      try {
        // Only show full-page loading on initial mount
        if (isInitialMount.current && !isSearching) {
          setLoading(true)
          isInitialMount.current = false
        } else if (isSearching) {
          // Show search loading overlay on cards only
          setSearchLoading(true)
        }
        
        const data = await courseService.getAllCourses(debouncedSearch || undefined)
        setCourses(data)
        setError(null)
      } catch (err) {
        console.error('Error fetching courses:', err)
        setError('Failed to load courses. Please try again.')
        if (!isSearching) {
          hasFetchedRef.current = false // Reset on error to allow retry
        }
      } finally {
        setLoading(false)
        setSearchLoading(false)
      }
    }

    fetchCourses()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch])

  const handleCourseClick = (course: Course) => {
    navigate(routes.student.courseDetail(course.id))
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
          {/* Courses Grid Skeleton */}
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
            All Courses
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Browse available courses from all centers
          </p>
          
          {/* Search Input */}
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rafiq-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <p className="text-gray-500 dark:text-gray-400">Loading courses...</p>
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
            <CourseList courses={courses} onCourseClick={handleCourseClick} />
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
