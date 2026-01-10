import { useNavigate } from 'react-router-dom'
import { Edit, Trash2, Building2 } from 'lucide-react'
import Badge from '@/components/common/Badge'
import { Avatar } from '@/components/common'
import type { Center } from '@/types/auth.types'

interface CenterTableProps {
  centers: Center[]
  onDelete?: (center: Center) => void
  onEdit?: (center: Center) => void
}

export default function CenterTable({ centers, onDelete, onEdit }: CenterTableProps) {
  const navigate = useNavigate()

  const getStatusBadge = (status?: string) => {
    if (!status || status === 'pending') {
      return { variant: 'warning' as const, label: 'Pending' }
    }
    if (status === 'approve') {
      return { variant: 'success' as const, label: 'Approved' }
    }
    if (status === 'blocked') {
      return { variant: 'error' as const, label: 'Blocked' }
    }
    return { variant: 'gray' as const, label: 'Unknown' }
  }

  const handleRowClick = (id: number) => {
    navigate(`/admin/centers/${id}/edit`)
  }

  const handleEdit = (e: React.MouseEvent, center: Center) => {
    e.stopPropagation()
    if (onEdit) {
      onEdit(center)
    } else {
      navigate(`/admin/centers/${center.id}/edit`)
    }
  }

  const handleDelete = (e: React.MouseEvent, center: Center) => {
    e.stopPropagation()
    if (onDelete) {
      onDelete(center)
    }
  }

  if (centers.length === 0) {
    return (
      <div className="text-center py-12">
        <Building2 className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
        <p className="text-gray-500 dark:text-gray-400">No centers found</p>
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
              Center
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
              Status
            </th>
            <th
              scope="col"
              className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
            >
              Location
            </th>
            <th
              scope="col"
              className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-gray-100"
            >
              Phone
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
          {centers.map((center) => {
            const statusBadge = getStatusBadge(center.status)
            const email = center.email || 'N/A'
            const location = center.location || center.center?.location || 'N/A'
            const phoneNumber = center.phone_number || center.center?.phone_number || 'N/A'

            return (
              <tr
                key={center.id}
                onClick={() => handleRowClick(center.id)}
                className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-6">
                  <div className="flex items-center gap-3">
                    <Avatar
                      name={center.name}
                      size="sm"
                      className="flex-shrink-0"
                    />
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {center.name || 'Unnamed Center'}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600 dark:text-gray-400">
                  {center.username || 'N/A'}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600 dark:text-gray-400">
                  {email}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm">
                  <Badge variant={statusBadge.variant} size="sm">
                    {statusBadge.label}
                  </Badge>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600 dark:text-gray-400">
                  {location}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-600 dark:text-gray-400">
                  {phoneNumber}
                </td>
                <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={(e) => handleEdit(e, center)}
                      className="text-rafiq-blue-600 dark:text-rafiq-blue-400 hover:text-rafiq-blue-700 dark:hover:text-rafiq-blue-300 p-1.5 rounded-md hover:bg-rafiq-blue-50 dark:hover:bg-rafiq-blue-900/20 transition-colors"
                      title="Edit"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={(e) => handleDelete(e, center)}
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

