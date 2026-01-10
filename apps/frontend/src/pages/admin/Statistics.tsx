import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Skeleton } from '@/components/common'
import {
  Users,
  Building2,
  BookOpen,
  FileText,
  HelpCircle,
  BarChart3,
  TrendingUp,
  Award,
  Clock,
  CheckCircle,
} from 'lucide-react'
import { adminSubjectService } from '@/services/adminSubjectService'
import { adminCenterService } from '@/services/adminCenterService'
import { studentService } from '@/services/studentService'
import type { Subject } from '@/types/subject.types'
import type { Center } from '@/types/auth.types'
import type { Student } from '@/types/auth.types'

interface Statistics {
  totalStudents: number
  totalCenters: number
  totalSubjects: number
  totalChapters: number
  totalQuestions: number
  approvedCenters: number
  pendingCenters: number
  blockedCenters: number
  scienceStudents: number
  literatureStudents: number
}

export default function AdminStatistics() {
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<Statistics>({
    totalStudents: 0,
    totalCenters: 0,
    totalSubjects: 0,
    totalChapters: 0,
    totalQuestions: 0,
    approvedCenters: 0,
    pendingCenters: 0,
    blockedCenters: 0,
    scienceStudents: 0,
    literatureStudents: 0,
  })

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        setLoading(true)
        
        // Fetch all data in parallel
        const [students, centers, subjects] = await Promise.all([
          studentService.getAllStudents(),
          adminCenterService.getAllCenters(),
          adminSubjectService.getAllSubjects(),
        ])

        // Calculate statistics
        const totalStudents = students.length
        const totalCenters = centers.length
        const totalSubjects = subjects.length

        // Count centers by status
        const approvedCenters = centers.filter((c) => c.status === 'approve').length
        const pendingCenters = centers.filter((c) => c.status === 'pending' || !c.status).length
        const blockedCenters = centers.filter((c) => c.status === 'blocked').length

        // Count students by stream
        const scienceStudents = students.filter((s) => {
          const streamName = s.stream?.name || s.student?.stream?.name
          return streamName === 'science'
        }).length
        const literatureStudents = students.filter((s) => {
          const streamName = s.stream?.name || s.student?.stream?.name
          return streamName === 'literature'
        }).length

        // Calculate chapters and questions (approximate from subjects)
        let totalChapters = 0
        let totalQuestions = 0
        
        // Note: This is an approximation. For accurate counts, we'd need to fetch all chapters and questions
        // For now, we'll use the chapters_count from subjects if available
        subjects.forEach((subject) => {
          const chaptersCount = (subject as any).chapters_count ?? subject.chapters?.length ?? 0
          totalChapters += chaptersCount
        })

        setStats({
          totalStudents,
          totalCenters,
          totalSubjects,
          totalChapters,
          totalQuestions, // Would need to fetch from chapters to get accurate count
          approvedCenters,
          pendingCenters,
          blockedCenters,
          scienceStudents,
          literatureStudents,
        })
      } catch (error) {
        console.error('Error fetching statistics:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStatistics()
  }, [])

  const statCards = [
    {
      title: 'Total Students',
      value: stats.totalStudents,
      icon: Users,
      color: 'text-rafiq-blue-600 dark:text-rafiq-blue-400',
      bgColor: 'bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20',
      description: `${stats.scienceStudents} Science • ${stats.literatureStudents} Literature`,
    },
    {
      title: 'Total Centers',
      value: stats.totalCenters,
      icon: Building2,
      color: 'text-rafiq-green-600 dark:text-rafiq-green-400',
      bgColor: 'bg-rafiq-green-50 dark:bg-rafiq-green-900/20',
      description: `${stats.approvedCenters} Approved • ${stats.pendingCenters} Pending`,
    },
    {
      title: 'Total Subjects',
      value: stats.totalSubjects,
      icon: BookOpen,
      color: 'text-rafiq-orange-600 dark:text-rafiq-orange-400',
      bgColor: 'bg-rafiq-orange-50 dark:bg-rafiq-orange-900/20',
      description: 'Across all streams',
    },
    {
      title: 'Total Chapters',
      value: stats.totalChapters,
      icon: FileText,
      color: 'text-rafiq-purple-600 dark:text-rafiq-purple-400',
      bgColor: 'bg-rafiq-purple-50 dark:bg-rafiq-purple-900/20',
      description: 'Learning materials',
    },
  ]

  const centerStatusCards = [
    {
      title: 'Approved',
      value: stats.approvedCenters,
      icon: CheckCircle,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      title: 'Pending',
      value: stats.pendingCenters,
      icon: Clock,
      color: 'text-yellow-600 dark:text-yellow-400',
      bgColor: 'bg-yellow-50 dark:bg-yellow-900/20',
    },
    {
      title: 'Blocked',
      value: stats.blockedCenters,
      icon: Award,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
    },
  ]

  const studentStreamCards = [
    {
      title: 'Science Stream',
      value: stats.scienceStudents,
      icon: TrendingUp,
      color: 'text-rafiq-blue-600 dark:text-rafiq-blue-400',
      bgColor: 'bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20',
      percentage: stats.totalStudents > 0 
        ? Math.round((stats.scienceStudents / stats.totalStudents) * 100) 
        : 0,
    },
    {
      title: 'Literature Stream',
      value: stats.literatureStudents,
      icon: BookOpen,
      color: 'text-rafiq-orange-600 dark:text-rafiq-orange-400',
      bgColor: 'bg-rafiq-orange-50 dark:bg-rafiq-orange-900/20',
      percentage: stats.totalStudents > 0 
        ? Math.round((stats.literatureStudents / stats.totalStudents) * 100) 
        : 0,
    },
  ]

  return (
    <DashboardLayout userRole="admin" userName="Admin Name Here" userPlan="Admin Plan">
      <div className="w-full space-y-6">
        {/* Page Header */}
        <div className="flex items-center gap-3">
          <BarChart3 className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
          <h1 className="text-2xl md:text-3xl font-bold tracking-tighter text-gray-900 dark:text-gray-100">
            Statistics
          </h1>
        </div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.title}
              className="bg-white dark:bg-gray-900 rounded-xl border-2 border-gray-200 dark:border-gray-800 p-6 shadow-sm"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
              {loading ? (
                <Skeleton variant="text" width="60px" height="32px" />
              ) : (
                <p className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-1">
                  {stat.value}
                </p>
              )}
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
                {stat.title}
              </p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Center Status Section */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Center Status Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {centerStatusCards.map((stat, index) => (
              <motion.div
                key={stat.title}
                className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div className="flex-1">
                  {loading ? (
                    <Skeleton variant="text" width="40px" height="24px" />
                  ) : (
                    <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                      {stat.value}
                    </p>
                  )}
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Student Stream Distribution */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Student Stream Distribution
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {studentStreamCards.map((stat, index) => (
              <motion.div
                key={stat.title}
                className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                      <stat.icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                    <div>
                      {loading ? (
                        <Skeleton variant="text" width="60px" height="24px" />
                      ) : (
                        <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                          {stat.value}
                        </p>
                      )}
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {stat.title}
                      </p>
                    </div>
                  </div>
                  {loading ? (
                    <Skeleton variant="text" width="40px" height="20px" />
                  ) : (
                    <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      {stat.percentage}%
                    </span>
                  )}
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <motion.div
                    className={`h-2 rounded-full ${stat.bgColor.replace('50', '500').replace('900/20', '600')}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${stat.percentage}%` }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="/admin/students"
              className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-yellow-500 dark:hover:border-yellow-500 transition-colors cursor-pointer"
            >
              <Users className="h-5 w-5 text-gray-600 dark:text-gray-400 mb-2" />
              <p className="font-medium text-gray-900 dark:text-gray-100">Manage Students</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">View and manage all students</p>
            </a>
            <a
              href="/admin/centers"
              className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-yellow-500 dark:hover:border-yellow-500 transition-colors cursor-pointer"
            >
              <Building2 className="h-5 w-5 text-gray-600 dark:text-gray-400 mb-2" />
              <p className="font-medium text-gray-900 dark:text-gray-100">Manage Centers</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Approve and manage centers</p>
            </a>
            <a
              href="/admin/subjects"
              className="p-4 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-yellow-500 dark:hover:border-yellow-500 transition-colors cursor-pointer"
            >
              <BookOpen className="h-5 w-5 text-gray-600 dark:text-gray-400 mb-2" />
              <p className="font-medium text-gray-900 dark:text-gray-100">Manage Subjects</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">View and manage subjects</p>
            </a>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
