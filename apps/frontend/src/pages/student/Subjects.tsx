import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import SubjectList from '@/components/subjects/SubjectList'
import { subjectService } from '@/services/subjectService'
import type { Subject } from '@/types'

export default function StudentSubjects() {
  const navigate = useNavigate()
  const [subjects, setSubjects] = useState<(Subject & { chapters_count?: number })[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        setLoading(true)
        const data = await subjectService.getSubjectsWithCounts()
        setSubjects(data)
      } catch (err) {
        console.error('Error fetching subjects:', err)
        setError('Failed to load subjects. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchSubjects()
  }, [])

  const handleSubjectClick = (subject: Subject) => {
    // Navigate to subject detail page
    navigate(`/student/subjects/${subject.id}`)
  }

  if (loading) {
    return (
      <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500 dark:text-gray-400">Loading subjects...</p>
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
      <SubjectList subjects={subjects} onSubjectClick={handleSubjectClick} />
    </DashboardLayout>
  )
}
