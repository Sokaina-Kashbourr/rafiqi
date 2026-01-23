import { useEffect, useState, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Skeleton } from '@/components/common'
import ChapterList from '@/components/chapters/ChapterList'
import { subjectService } from '@/services/subjectService'
import { chapterService } from '@/services/chapterService'
import type { Subject, Chapter } from '@/types'

export default function StudentChapters() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const subjectIdParam = searchParams.get('subjectId')
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [chapters, setChapters] = useState<(Chapter & { description?: string })[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const hasFetchedRef = useRef(false)

  useEffect(() => {
    if (hasFetchedRef.current) return
    hasFetchedRef.current = true

    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)
        // Use cached data if available, otherwise fetch
        const [subjectsData, chaptersData] = await Promise.all([
          subjectService.getAllSubjects(),
          chapterService.getAllChapters(),
        ])
        
        setSubjects(subjectsData)
        // Transform chapters to ensure they have the correct format
        const transformedChapters = chaptersData.map((ch) => ({
          id: ch.id,
          name: ch.name || ch.title || '',
          description: ch.description || '',
          subject_id: ch.subject_id,
        }))
        setChapters(transformedChapters)
      } catch (err) {
        console.error('Error fetching data:', err)
        setError('Failed to load chapters. Please try again.')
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
            <Skeleton variant="text" width="200px" height="48px" className="mb-2" />
            <Skeleton variant="text" width="300px" height="24px" />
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
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-gray-900 dark:text-gray-100 mb-2">
            All Chapters
          </h1>
          <p className="text-gray-700 dark:text-gray-300 text-base md:text-lg">
            Browse chapters from all subjects
          </p>
        </div>

        <ChapterList
          chapters={chapters}
          subjects={subjects}
          selectedSubjectId={subjectIdParam ? Number(subjectIdParam) : undefined}
          onChapterClick={handleChapterClick}
          onSubjectFilter={handleSubjectFilter}
        />
      </div>
    </DashboardLayout>
  )
}

