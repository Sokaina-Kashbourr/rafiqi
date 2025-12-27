import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { courseService } from '@/services/courseService'
import { routes } from '@/constants/routes'
import type { Course } from '@/types/course.types'
import { GraduationCap, Calendar, User, Building2, ArrowLeft } from 'lucide-react'

export default function StudentCourseDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const courseId = id ? parseInt(id, 10) : null
  
  const [course, setCourse] = useState<Course | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCourse = async () => {
      if (!courseId) return

      try {
        setLoading(true)
        const data = await courseService.getCourseById(courseId)
        setCourse(data)
      } catch (err) {
        console.error('Error fetching course:', err)
        setError('Failed to load course. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchCourse()
  }, [courseId])

  const formatDate = (date?: string) => {
    if (!date) return 'N/A'
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  if (loading) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500 dark:text-gray-400">Loading course...</p>
        </div>
      </DashboardLayout>
    )
  }

  if (error || !course) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            {error || 'Course not found'}
          </p>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
      <div className="w-full max-w-4xl mx-auto">
        <button
          onClick={() => navigate(routes.student.courses)}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
        </button>

        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20 rounded-lg">
              <GraduationCap className="h-8 w-8 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tighter text-gray-900 dark:text-gray-100">
                {course.title}
              </h1>
              {course.subject && (
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  {typeof course.subject === 'object' ? course.subject.name : course.subject}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {course.description && (
            <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-3">
                Description
              </h2>
              <p className="text-gray-600 dark:text-gray-400">{course.description}</p>
            </div>
          )}

          <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Course Details
            </h2>
            <div className="space-y-4">
              {course.teacher && (
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Teacher</p>
                    <p className="text-gray-900 dark:text-gray-100 font-medium">{course.teacher}</p>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Start Date</p>
                  <p className="text-gray-900 dark:text-gray-100 font-medium">
                    {formatDate(course.start_date)}
                  </p>
                </div>
              </div>
              {course.end_date && (
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">End Date</p>
                    <p className="text-gray-900 dark:text-gray-100 font-medium">
                      {formatDate(course.end_date)}
                    </p>
                  </div>
                </div>
              )}
              {course.center && (
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Center</p>
                    <p className="text-gray-900 dark:text-gray-100 font-medium">
                      {typeof course.center === 'object' 
                        ? (course.center as any).user?.name || 'N/A'
                        : 'N/A'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
