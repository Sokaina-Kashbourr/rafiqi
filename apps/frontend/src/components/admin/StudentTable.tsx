import { useNavigate } from 'react-router-dom'
import { Edit, Trash2, User } from 'lucide-react'
import Badge from '@/components/common/Badge'
import { Avatar } from '@/components/common'
import type { Student } from '@/types/auth.types'

interface StudentTableProps {
  students: Student[]
  onDelete?: (student: Student) => void
  onEdit?: (student: Student) => void
}

export default function StudentTable({ students, onDelete, onEdit }: StudentTableProps) {
  const navigate = useNavigate()

  const getStreamBadge = (student: Student) => {
    // Try multiple paths to get stream name
    const streamName = 
      student.stream?.name || 
      student.student?.stream?.name
    
    if (!streamName) {
      return { variant: 'gray' as const, label: 'No Stream' }
    }
    
    if (streamName === 'science') {
      return { variant: 'primary' as const, label: 'Science' }
    }
    if (streamName === 'literature') {
      return { variant: 'warning' as const, label: 'Literature' }
    }
    return { variant: 'gray' as const, label: 'No Stream' }
  }

  const handleRowClick = (id: number) => {
    navigate(`/admin/students/${id}/edit`)
  }

  const handleEdit = (e: React.MouseEvent, student: Student) => {
    e.stopPropagation()
    if (onEdit) {
      onEdit(student)
    } else {
      navigate(`/admin/students/${student.id}/edit`)
    }
  }

  const handleDelete = (e: React.MouseEvent, student: Student) => {
    e.stopPropagation()
    if (onDelete) {
      onDelete(student)
    }
  }


  if (students.length === 0) {
    return (
      <div className="text-center py-12">
        <User className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
        <p className="text-gray-500 dark:text-gray-400">No students found</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto w-full rounded-xl overflow-hidden">
      <table className="min-w-full divide-y divide-gray-300 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th
                  scope="col"
                  className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-100 sm:pl-6"
                >
                  Student
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
                >
                  Username
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
                >
                  Email
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
                >
                  Stream
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
                >
                  School
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
                >
                  Phone
                </th>
                <th
                  scope="col"
                  className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
                >
                  City
                </th>
                <th
                  scope="col"
                  className="relative py-3.5 pl-3 pr-4 sm:pr-6"
                >
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-900">
              {students.map((student) => {
                const streamBadge = getStreamBadge(student)
                const email = student.email || student.student?.email || 'N/A'
                const schoolName = student.school_name || student.student?.school_name || 'N/A'
                const phoneNumber = student.phone_number || student.student?.phone_number || 'N/A'
                const city = student.city || student.student?.city || 'N/A'

                return (
                  <tr
                    key={student.id}
                    onClick={() => handleRowClick(student.id)}
                    className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-6">
                      <div className="flex items-center gap-3">
                        <Avatar
                          name={student.name}
                          size="sm"
                          className="flex-shrink-0"
                        />
                        <div className="flex flex-col">
                          <span className="font-medium text-gray-900 dark:text-gray-100">
                            {student.name || 'Unnamed Student'}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600 dark:text-gray-400">
                      {student.username || 'N/A'}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600 dark:text-gray-400">
                      {email}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm">
                      <Badge variant={streamBadge.variant} size="sm">
                        {streamBadge.label}
                      </Badge>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600 dark:text-gray-400">
                      {schoolName}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600 dark:text-gray-400">
                      {phoneNumber}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600 dark:text-gray-400">
                      {city}
                    </td>
                    <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={(e) => handleEdit(e, student)}
                          className="text-rafiq-blue-600 dark:text-rafiq-blue-400 hover:text-rafiq-blue-700 dark:hover:text-rafiq-blue-300 p-1.5 rounded-md hover:bg-rafiq-blue-50 dark:hover:bg-rafiq-blue-900/20 transition-colors"
                          title="Edit"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={(e) => handleDelete(e, student)}
                          className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 p-1.5 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
    </div>
  )
}

