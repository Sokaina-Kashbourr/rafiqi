import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Skeleton } from '@/components/common'
import {
  GraduationCap,
  Users,
  Eye,
  BookOpen,
} from 'lucide-react'
import { centerCourseService } from '@/services/centerCourseService'

interface DashboardStats {
  totalCourses: number
  centerViews: number
  courseViews: number
}

export default function CenterDashboard() {
  const [userName, setUserName] = useState<string>('Center')
  const [stats, setStats] = useState<DashboardStats>({
    totalCourses: 0,
    centerViews: 0,
    courseViews: 0,
  })
  const [loading, setLoading] = useState(true)
  const fetchedUserRef = useRef(false)
  const fetchedStatsRef = useRef(false)

  useEffect(() => {
    if (fetchedUserRef.current) return
    fetchedUserRef.current = true

    const fetchUser = async () => {
      try {
        const storedUser = localStorage.getItem('user')
        if (storedUser) {
          const user = JSON.parse(storedUser)
          setUserName(user.name || 'Center')
        }
      } catch (error) {
        console.error('Error fetching user:', error)
      }
    }

    fetchUser()
  }, [])

  useEffect(() => {
    if (fetchedStatsRef.current) return
    fetchedStatsRef.current = true

    const fetchStats = async () => {
      try {
        setLoading(true)
        // Fetch real course count
        const courses = await centerCourseService.getAllCourses()
        
        // Set stats with real course count and placeholder view counts
        setStats({
          totalCourses: courses.length,
          centerViews: 1245, // Placeholder - students who viewed the center
          courseViews: 3420, // Placeholder - total course views
        })
      } catch (error) {
        console.error('Error fetching courses:', error)
        // Use placeholder data on error
        setStats({
          totalCourses: 0,
          centerViews: 1245,
          courseViews: 3420,
        })
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const statCards = [
    {
      title: 'Total Courses',
      value: stats.totalCourses,
      icon: GraduationCap,
      color: 'text-rafiq-blue-600 dark:text-rafiq-blue-400',
      bgColor: 'bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20',
      description: 'Active courses',
    },
    {
      title: 'Center Views',
      value: stats.centerViews.toLocaleString(),
      icon: Eye,
      color: 'text-rafiq-green-600 dark:text-rafiq-green-400',
      bgColor: 'bg-rafiq-green-50 dark:bg-rafiq-green-900/20',
      description: 'Students viewed your center',
    },
    {
      title: 'Course Views',
      value: stats.courseViews.toLocaleString(),
      icon: BookOpen,
      color: 'text-rafiq-yellow-600 dark:text-rafiq-yellow-400',
      bgColor: 'bg-rafiq-yellow-50 dark:bg-rafiq-yellow-900/20',
      description: 'Total course views',
    },
  ]

  if (loading) {
    return (
      <DashboardLayout userRole="center" userName={userName} userPlan="Center Plan">
        <div className="w-full space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} variant="card" width="100%" height="150px" />
            ))}
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout userRole="center" userName={userName} userPlan="Center Plan">
      <div className="w-full space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.title}
              className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="flex-1">
                  <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {stat.value}
                  </p>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                    {stat.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Info */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Overview
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your courses and track student engagement. Create new courses, update existing ones, and monitor how many students are viewing your center and courses.
          </p>
        </div>
      </div>
    </DashboardLayout>
  )
}
