import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import ChapterList from '@/components/chapters/ChapterList'
import { subjectService } from '@/services/subjectService'
import { chapterService } from '@/services/chapterService'
import type { Subject, Chapter } from '@/types'

export default function StudentChapters() {
  const navigate = useNavigate()
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [chapters, setChapters] = useState<(Chapter & { description?: string })[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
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
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500 dark:text-gray-400">Loading chapters...</p>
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
      <div className="w-full">
        <div className="mb-8">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-gray-900 dark:text-gray-100 mb-2">
            All Chapters
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Browse chapters from all subjects
          </p>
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

