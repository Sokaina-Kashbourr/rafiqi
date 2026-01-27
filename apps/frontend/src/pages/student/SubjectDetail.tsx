import { useEffect, useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { ChapterCard } from '@/components/chapters/ChapterCard'
import CourseList from '@/components/courses/CourseList'
import { Skeleton } from '@/components/common'
import NotFound from '@/pages/NotFound'
import { BookOpen, GraduationCap } from 'lucide-react'
import { subjectService } from '@/services/subjectService'
import { routes } from '@/constants/routes'
import type { Subject, Chapter } from '@/types'
import type { Course } from '@/types/course.types'
import noDataIllustration from '@/assets/images/undraw_no-data_ig65.svg'

export default function StudentSubjectDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const subjectId = id ? parseInt(id, 10) : null
  
  const [subject, setSubject] = useState<Subject | null>(null)
  const [chapters, setChapters] = useState<(Chapter & { description?: string })[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const lastFetchedIdRef = useRef<number | null>(null)

  useEffect(() => {
    if (!subjectId) return
    if (lastFetchedIdRef.current === subjectId) return
    lastFetchedIdRef.current = subjectId

    const fetchSubject = async () => {
      try {
        setLoading(true)
        const data = await subjectService.getSubjectById(subjectId)
        setSubject(data)
        
        // Transform chapters from backend format (title) to frontend format (name)
        if (data.chapters && Array.isArray(data.chapters)) {
          const transformedChapters = data.chapters.map((ch: any) => ({
            id: ch.id,
            name: ch.title || ch.name || '',
            description: ch.description || '',
            subject_id: data.id,
          }))
          setChapters(transformedChapters)
        }
        
        // Extract courses from subject data
        if (data.courses && Array.isArray(data.courses)) {
          setCourses(data.courses)
        }
      } catch (err: any) {
        console.error('Error fetching subject:', err)
        if (err.response?.status === 404) {
          setError('not_found') // Use special flag for not found
          setLoading(false) // Stop loading immediately
        } else if (err.response?.status === 403) {
          setError('unauthorized') // Use special flag for unauthorized
          setLoading(false) // Stop loading immediately
        } else {
          setError('Failed to load subject. Please try again.')
          setLoading(false)
        }
        lastFetchedIdRef.current = null // Reset on error to allow retry
      } finally {
        // Loading is set in catch block
      }
    }

    fetchSubject()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectId])

  const handleChapterClick = (chapter: Chapter) => {
    // Navigate to chapter detail page
    navigate(`/student/chapters/${chapter.id}`)
  }

  const handleCourseClick = (course: Course) => {
    // Navigate to course detail page
    navigate(routes.student.courseDetail(course.id))
  }

  if (loading) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="w-full">
          {/* Page Header Skeleton */}
          <div className="mb-8">
            <Skeleton variant="text" width="300px" height="48px" className="mb-2" />
            <Skeleton variant="text" width="400px" height="24px" />
          </div>

          {/* Chapters Section Skeleton */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Skeleton variant="rectangle" width="24px" height="24px" />
              <Skeleton variant="text" width="150px" height="32px" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, index) => (
                <Skeleton key={index} variant="card" width="100%" height="200px" />
              ))}
            </div>
          </div>

          {/* Separator */}
          <hr className="border-gray-200 dark:border-gray-800 my-8" />

          {/* Courses Section Skeleton */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Skeleton variant="rectangle" width="24px" height="24px" />
              <Skeleton variant="text" width="200px" height="32px" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, index) => (
                <Skeleton key={index} variant="card" width="100%" height="250px" />
              ))}
            </div>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (error || !subject) {
    const isNotFound = error === 'not_found'
    const isUnauthorized = error === 'unauthorized'
    
    let title = 'Subject Not Found'
    let message = 'The subject you are looking for does not exist.'
    
    if (isUnauthorized) {
      title = 'Access Denied'
      message = 'You do not have permission to access this subject.'
    } else if (isNotFound) {
      title = 'Subject Not Found'
      message = 'The subject you are looking for does not exist or has been removed.'
    } else if (error) {
      title = 'Error Loading Subject'
      message = error
    }
    
    return (
      <NotFound
        title={title}
        message={message}
        backTo={routes.student.subjects}
        backLabel="Back to Subjects"
        useUnauthorizedAnimation={isUnauthorized}
      />
    )
  }

  return (
    <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
      <div className="w-full">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-gray-900 dark:text-gray-100 mb-2">
            {subject.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Browse chapters and related courses for {subject.name}
          </p>
        </div>

        {/* Chapters Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="h-5 w-5 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Chapters</h2>
          </div>
          {chapters.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {chapters.map((chapter) => (
                <ChapterCard
                  key={chapter.id}
                  chapter={chapter}
                  onClick={() => handleChapterClick(chapter)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <motion.img
                src={noDataIllustration}
                alt="No chapters available"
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
                No Chapters Available
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                No chapters available for this subject
              </p>
            </div>
          )}
        </div>

        {/* Separator */}
        <hr className="border-gray-200 dark:border-gray-800 my-8" />

        {/* Courses Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap className="h-5 w-5 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Related Courses</h2>
          </div>
          <CourseList courses={courses} onCourseClick={handleCourseClick} />
        </div>
      </div>
    </DashboardLayout>
  )
}
