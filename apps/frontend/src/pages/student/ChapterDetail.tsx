import { useEffect, useState, useRef } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button, Skeleton } from '@/components/common'
import NotFound from '@/pages/NotFound'
import { ChevronRight, HelpCircle, Video, ExternalLink } from 'lucide-react'
import { chapterService } from '@/services/chapterService'
import { routes } from '@/constants/routes'
import type { Chapter, Subject, Question } from '@/types'
import noDataIllustration from '@/assets/images/undraw_no-data_ig65.svg'

export default function StudentChapterDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const chapterId = id ? parseInt(id, 10) : null
  
  const [chapter, setChapter] = useState<Chapter | null>(null)
  const [questions, setQuestions] = useState<Question[]>([])
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const lastFetchedIdRef = useRef<number | null>(null)

  useEffect(() => {
    if (!chapterId) {
      setLoading(false)
      return
    }

    // Only fetch if ID changed
    if (lastFetchedIdRef.current === chapterId) return
    lastFetchedIdRef.current = chapterId

    const fetchChapter = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await chapterService.getChapterById(chapterId)
        setChapter(data)
        setQuestions(data.questions || [])
        setVideoUrl((data as any).video_url || (data as any).videoUrl || null)
      } catch (err: any) {
        console.error('Error fetching chapter:', err)
        if (err.response?.status === 404) {
          setError('not_found')
        } else if (err.response?.status === 403) {
          setError('unauthorized')
        } else {
          setError('Failed to load chapter. Please try again.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchChapter()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chapterId])

  if (loading) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="w-full">
          {/* Breadcrumb Skeleton */}
          <nav className="mb-6 flex items-center space-x-2">
            <Skeleton variant="text" width="80px" height="20px" />
            <Skeleton variant="rectangle" width="16px" height="16px" />
            <Skeleton variant="text" width="100px" height="20px" />
            <Skeleton variant="rectangle" width="16px" height="16px" />
            <Skeleton variant="text" width="120px" height="20px" />
          </nav>

          {/* Page Header Skeleton */}
          <div className="mb-8">
            <Skeleton variant="text" width="300px" height="48px" className="mb-2" />
            <Skeleton variant="text" width="500px" height="24px" />
          </div>

          {/* Separator */}
          <hr className="border-gray-200 dark:border-gray-800 my-8" />

          {/* Questions Section Skeleton */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Skeleton variant="rectangle" width="24px" height="24px" />
              <Skeleton variant="text" width="150px" height="32px" />
            </div>
            <div className="max-w-md">
              <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
                <div className="space-y-4">
                  <Skeleton variant="rectangle" width="48px" height="48px" />
                  <Skeleton variant="text" width="200px" height="24px" />
                  <Skeleton variant="text" width="100%" height="20px" />
                  <Skeleton variant="rectangle" width="100%" height="40px" />
                </div>
              </div>
            </div>
          </div>

          {/* Video Section Skeleton */}
          <hr className="border-gray-200 dark:border-gray-800 my-8" />
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Skeleton variant="rectangle" width="24px" height="24px" />
              <Skeleton variant="text" width="100px" height="32px" />
            </div>
            <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <Skeleton variant="text" width="150px" height="24px" className="mb-2" />
                  <Skeleton variant="text" width="100px" height="20px" />
                </div>
                <Skeleton variant="rectangle" width="24px" height="24px" />
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (error || !chapter) {
    const isNotFound = error === 'not_found'
    const isUnauthorized = error === 'unauthorized'
    
    let title = 'Chapter Not Found'
    let message = 'The chapter you are looking for does not exist.'
    
    if (isUnauthorized) {
      title = 'Access Denied'
      message = 'You do not have permission to access this chapter.'
    } else if (isNotFound) {
      title = 'Chapter Not Found'
      message = 'The chapter you are looking for does not exist or has been removed.'
    } else if (error) {
      title = 'Error Loading Chapter'
      message = error
    }
    
    return (
      <NotFound
        title={title}
        message={message}
        backTo={routes.student.chapters}
        backLabel="Back to Chapters"
        useUnauthorizedAnimation={isUnauthorized}
      />
    )
  }

  const subject = chapter.subject

  return (
    <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
      <div className="w-full">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center space-x-2 text-sm">
          <Link
            to="/student/subjects"
            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
          >
            Subjects
          </Link>
          <ChevronRight className="h-4 w-4 text-gray-400" />
          {subject && (
            <>
              <Link
                to={`/student/subjects/${subject.id}`}
                className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
              >
                {subject.name}
              </Link>
              <ChevronRight className="h-4 w-4 text-gray-400" />
            </>
          )}
          <span className="text-gray-900 dark:text-gray-100 font-medium">{chapter.name}</span>
        </nav>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-gray-900 dark:text-gray-100 mb-2">
            {chapter.name}
          </h1>
          {chapter.description && (
            <p className="text-gray-600 dark:text-gray-400">{chapter.description}</p>
          )}
        </div>

        {/* Horizontal Separator */}
        <hr className="border-gray-200 dark:border-gray-800 my-8" />

        {/* Questions Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <HelpCircle className="h-5 w-5 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Questions</h2>
          </div>
          {questions.length > 0 ? (
            <div className="max-w-md">
              <div className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20 rounded-lg">
                    <HelpCircle className="h-5 w-5 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
                  </div>
                </div>
                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-2">
                  {questions.length} {questions.length === 1 ? 'Question' : 'Questions'}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  Read and practice all questions for this chapter
                </p>
                <Button
                  onClick={() => navigate(`/student/chapters/${chapterId}/questions`)}
                  className="w-full font-medium"
                >
                  Read Questions
                </Button>
              </div>
            </div>
          ) : (
            <div className="text-center py-16">
              <motion.img
                src={noDataIllustration}
                alt="No questions available"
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
                No Questions Available
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                No questions available for this chapter
              </p>
            </div>
          )}
        </div>

        {/* Horizontal Separator */}
        {videoUrl && <hr className="border-gray-200 dark:border-gray-800 my-8" />}

        {/* Videos Section */}
        {videoUrl && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Video className="h-5 w-5 text-rafiq-green-600 dark:text-rafiq-green-400" />
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Video</h2>
            </div>
            <a
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div className="flex-1">
                <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 group-hover:text-rafiq-blue-600 dark:group-hover:text-rafiq-blue-400 transition-colors">
                  Chapter Video
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Click to watch</p>
              </div>
              <ExternalLink className="h-5 w-5 text-gray-400 group-hover:text-rafiq-blue-600 dark:group-hover:text-rafiq-blue-400 transition-colors" />
            </a>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
