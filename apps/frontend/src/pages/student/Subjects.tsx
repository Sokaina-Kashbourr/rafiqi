import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Skeleton } from '@/components/common'
import SubjectList from '@/components/subjects/SubjectList'
import { subjectService } from '@/services/subjectService'
import type { Subject } from '@/types'

export default function StudentSubjects() {
  const navigate = useNavigate()
  const [subjects, setSubjects] = useState<(Subject & { chapters_count?: number })[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const hasFetchedRef = useRef(false)

  useEffect(() => {
    // One-time guard to prevent duplicate API calls
    if (hasFetchedRef.current) return
    hasFetchedRef.current = true

    const fetchSubjects = async () => {
      try {
        setLoading(true)
        // Use getAllSubjects() which already includes chapters_count from backend
        const data = await subjectService.getAllSubjects()
        setSubjects(data)
      } catch (err) {
        console.error('Error fetching subjects:', err)
        setError('Failed to load subjects. Please try again.')
        hasFetchedRef.current = false // Reset on error to allow retry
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
        <div className="w-full">
          <div className="text-left w-full mb-8">
            <Skeleton variant="text" width="200px" height="48px" className="mb-2" />
            <Skeleton variant="text" width="300px" height="24px" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <Skeleton key={index} variant="card" width="100%" height="300px" />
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
      <SubjectList subjects={subjects} onSubjectClick={handleSubjectClick} />
    </DashboardLayout>
  )
}
