import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { ChapterCard } from '@/components/chapters/ChapterCard'
import { ChevronRight, BookOpen, GraduationCap } from 'lucide-react'
import { subjectService } from '@/services/subjectService'
import type { Subject, Chapter } from '@/types'

export default function StudentSubjectDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const subjectId = id ? parseInt(id, 10) : null
  
  const [subject, setSubject] = useState<Subject | null>(null)
  const [chapters, setChapters] = useState<(Chapter & { description?: string })[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSubject = async () => {
      if (!subjectId) return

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
      } catch (err) {
        console.error('Error fetching subject:', err)
        setError('Failed to load subject. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchSubject()
  }, [subjectId])

  const handleChapterClick = (chapter: Chapter) => {
    // Navigate to chapter detail page
    navigate(`/student/chapters/${chapter.id}`)
  }

  if (loading) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500 dark:text-gray-400">Loading subject...</p>
        </div>
      </DashboardLayout>
    )
  }

  if (error || !subject) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">
            {error || 'Subject not found'}
          </p>
        </div>
      </DashboardLayout>
    )
  }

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
          <span className="text-gray-900 dark:text-gray-100 font-medium">{subject.name}</span>
        </nav>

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
            <p className="text-gray-500 dark:text-gray-400">No chapters available for this subject</p>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
