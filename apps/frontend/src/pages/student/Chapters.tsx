import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Skeleton } from '@/components/common'
import ChapterList from '@/components/chapters/ChapterList'
import { subjectService } from '@/services/subjectService'
import { chapterService } from '@/services/chapterService'
import { BookOpen } from 'lucide-react'
import type { Subject, Chapter } from '@/types'

export default function StudentChapters() {
  const navigate = useNavigate()
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [chapters, setChapters] = useState<(Chapter & { description?: string })[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const hasFetchedRef = useRef(false)

  useEffect(() => {
    // One-time guard to prevent duplicate API calls
    if (hasFetchedRef.current) return
    hasFetchedRef.current = true

    const fetchData = async () => {
      try {
        setLoading(true)
        // Fetch subjects and chapters in parallel
        const [subjectsData, chaptersData] = await Promise.all([
          subjectService.getAllSubjects(),
          chapterService.getAllChapters(),
        ])
        
        setSubjects(subjectsData)
        setChapters(chaptersData)
      } catch (err) {
        console.error('Error fetching data:', err)
        setError('Failed to load chapters. Please try again.')
        hasFetchedRef.current = false // Reset on error to allow retry
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleChapterClick = (chapter: Chapter) => {
    // Navigate to chapter detail page
    navigate(`/student/chapters/${chapter.id}`)
  }

  const handleSubjectFilter = (subjectId: number | null) => {
    // Filter is handled internally by ChapterList, no navigation needed
  }

  if (loading) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="w-full max-w-6xl mx-auto">
          {/* Header Skeleton */}
          <div className="mb-8">
            <div className="bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-200 dark:border-yellow-800 rounded-xl p-8 shadow-lg">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
                <Skeleton variant="circle" width="48px" height="48px" />
                <div className="flex-1">
                  <Skeleton variant="text" width="200px" height="40px" className="mb-2" />
                  <Skeleton variant="text" width="250px" height="24px" />
                </div>
              </div>
            </div>
          </div>
          {/* Chapters Grid Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <Skeleton key={index} variant="card" width="100%" height="150px" />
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
        {/* Combined Header Section */}
        <div className="mb-8">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-200 dark:border-yellow-800 rounded-xl p-8 shadow-lg">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
              <div className="p-3 bg-yellow-100 dark:bg-yellow-800/30 rounded-lg">
                <BookOpen className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-gray-900 dark:text-gray-100 mb-2">
                  All Chapters
                </h1>
                <p className="text-gray-700 dark:text-gray-300 text-base md:text-lg">
                  Browse chapters from all subjects
                </p>
              </div>
            </div>
          </div>
        </div>

        <ChapterList
          chapters={chapters}
          subjects={subjects}
          onChapterClick={handleChapterClick}
          onSubjectFilter={handleSubjectFilter}
        />
      </div>
    </DashboardLayout>
  )
}

