import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { centerService } from '@/services/centerService'
import { routes } from '@/constants/routes'
import CourseList from '@/components/courses/CourseList'
import type { CenterData, Course } from '@/types/course.types'
import { Building2, MapPin, Phone, Mail, ArrowLeft, GraduationCap } from 'lucide-react'

export default function StudentCenterDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const centerId = id ? parseInt(id, 10) : null
  
  const [center, setCenter] = useState<CenterData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCenter = async () => {
      if (!centerId) return

      try {
        setLoading(true)
        setError(null)
        const data = await centerService.getCenterById(centerId)
        setCenter(data)
      } catch (err: any) {
        console.error('Error fetching center:', err)
        const errorMessage = err?.response?.data?.message || err?.response?.data?.error || err?.message || 'Failed to load center. Please try again.'
        setError(errorMessage)
      } finally {
        setLoading(false)
      }
    }

    fetchCenter()
  }, [centerId])

  if (loading) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full border-4 border-gray-300 border-t-yellow-600 h-12 w-12"></div>
        </div>
      </DashboardLayout>
    )
  }

  if (error || !center) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            {error || 'Center not found'}
          </p>
          <button
            onClick={() => navigate(routes.student.centers)}
            className="mt-4 text-rafiq-blue-600 dark:text-rafiq-blue-400 hover:underline"
          >
            Back to Centers
          </button>
        </div>
      </DashboardLayout>
    )
  }

  const centerName = (center as any).user?.name || center.name || 'Unnamed Center'
  const centerInitials = centerName
    .split(' ')
    .map((word: string) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
      <div className="w-full max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(routes.student.centers)}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Centers
        </button>

        {/* Center Header */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 md:p-8 shadow-sm mb-6">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
            {center.img_url ? (
              <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden flex-shrink-0">
                <img
                  src={center.img_url}
                  alt={centerName}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    const parent = target.parentElement
                    if (parent) {
                      parent.innerHTML = `<div class="w-full h-full rounded-full flex items-center justify-center font-semibold text-gray-700 dark:text-gray-800 text-lg md:text-xl bg-yellow-200 dark:bg-yellow-300">${centerInitials}</div>`
                    }
                  }}
                />
              </div>
            ) : (
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center font-semibold text-gray-700 dark:text-gray-800 text-lg md:text-xl bg-yellow-200 dark:bg-yellow-300 shadow-sm flex-shrink-0">
                {centerInitials}
              </div>
            )}
            <div className="flex-1">
              <h1 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                {centerName}
              </h1>
              {center.description && (
                <p className="text-gray-600 dark:text-gray-400 text-base md:text-lg">
                  {center.description}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Center Details */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 md:p-8 shadow-sm">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
            Contact Information
          </h2>
          <div className="space-y-4">
            {center.location && (
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gray-600 dark:text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                  <p className="text-gray-900 dark:text-gray-100">{center.location}</p>
                </div>
              </div>
            )}
            {center.phone_number && (
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-gray-600 dark:text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                  <p className="text-gray-900 dark:text-gray-100">{center.phone_number}</p>
                </div>
              </div>
            )}
            {center.email && (
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-gray-600 dark:text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                  <p className="text-gray-900 dark:text-gray-100">{center.email}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Courses Section */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 md:p-8 shadow-sm mt-6">
          <div className="flex items-center gap-3 mb-6">
            <GraduationCap className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-gray-100">
              Available Courses
            </h2>
          </div>
          {center.courses && center.courses.length > 0 ? (
            <CourseList
              courses={center.courses}
              onCourseClick={(course: Course) => {
                navigate(routes.student.courseDetail(course.id))
              }}
            />
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-gray-400">
                No courses available at this center yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
