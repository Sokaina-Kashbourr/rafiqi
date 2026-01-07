import { useEffect, useState } from 'react'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { StatCard } from '@/components/common/StatCard'
import { ActivityItem } from '@/components/common/ActivityItem'
import { Skeleton } from '@/components/common'
import {
  BookOpen,
  FileText,
  Award,
  HelpCircle,
  Activity,
  Bell,
  Plus,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { routes } from '@/constants/routes'
import { authService } from '@/services/auth'
import { subjectService } from '@/services/subjectService'
import { chapterService } from '@/services/chapterService'
import { resultService } from '@/services/resultService'
import type { Student, Subject, Chapter } from '@/types'
import type { Result } from '@/types/quiz.types'

interface DashboardStats {
  subjectsCount: number
  chaptersCount: number
  quizzesTaken: number
  averageScore: number
}

export default function StudentDashboard() {
  const navigate = useNavigate()
  const [userName, setUserName] = useState<string>('Student')
  const [loadingUser, setLoadingUser] = useState(true)
  const [stats, setStats] = useState<DashboardStats>({
    subjectsCount: 0,
    chaptersCount: 0,
    quizzesTaken: 0,
    averageScore: 0,
  })
  const [recentResults, setRecentResults] = useState<Result[]>([])
  const [loadingStats, setLoadingStats] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        // First try to get from localStorage (from login)
        const storedUser = localStorage.getItem('user')
        if (storedUser) {
          const user = JSON.parse(storedUser)
          setUserName(user.name || 'Student')
          setLoadingUser(false)
          return
        }

        // If not in localStorage, fetch from API
        setLoadingUser(true)
        const user = await authService.getCurrentStudent()
        setUserName(user.name || 'Student')
        // Store in localStorage for future use
        localStorage.setItem('user', JSON.stringify(user))
      } catch (error) {
        console.error('Error fetching user:', error)
        // Keep default name if fetch fails
      } finally {
        setLoadingUser(false)
      }
    }

    fetchUser()
  }, [])

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoadingStats(true)
        
        // Fetch all data in parallel
        const [subjects, chapters, results] = await Promise.all([
          subjectService.getAllSubjects(),
          chapterService.getAllChapters(),
          resultService.getAllResults(),
        ])

        // Calculate stats
        const subjectsCount = subjects.length
        const chaptersCount = chapters.length
        const quizzesTaken = results.length

        // Calculate average score
        let totalScore = 0
        let totalQuestions = 0
        results.forEach((result) => {
          const correct = result.correct_answers ?? result.score ?? 0
          const total = result.total_questions ?? 0
          if (total > 0) {
            totalScore += (correct / total) * 100
            totalQuestions += 1
          }
        })
        const averageScore = totalQuestions > 0 ? Math.round(totalScore / totalQuestions) : 0

        setStats({
          subjectsCount,
          chaptersCount,
          quizzesTaken,
          averageScore,
        })

        // Get recent results (last 5) for activity feed
        const sortedResults = [...results]
          .sort((a, b) => {
            const dateA = new Date(a.completed_at || a.created_at || 0).getTime()
            const dateB = new Date(b.completed_at || b.created_at || 0).getTime()
            return dateB - dateA
          })
          .slice(0, 5)
        
        setRecentResults(sortedResults)
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      } finally {
        setLoadingStats(false)
      }
    }

    fetchDashboardData()
  }, [])
  
  // Get time-based greeting
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'GOOD MORNING'
    if (hour < 18) return 'GOOD AFTERNOON'
    return 'GOOD EVENING'
  }

  // Format date
  const getFormattedDate = () => {
    const date = new Date()
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }
    return date.toLocaleDateString('en-US', options)
  }

  // Get time ago string
  const getTimeAgo = (date: Date): string => {
    const now = new Date()
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)
    
    if (diffInSeconds < 60) return 'Just now'
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} min ago`
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hour${Math.floor(diffInSeconds / 3600) > 1 ? 's' : ''} ago`
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} day${Math.floor(diffInSeconds / 86400) > 1 ? 's' : ''} ago`
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <DashboardLayout userRole="student" userName={userName} userPlan="Student Plan">
      <>
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border-2 border-yellow-200 dark:border-yellow-800 rounded-xl p-6 md:p-8 shadow-lg">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex-1">
                <p className="text-sm md:text-base font-semibold text-yellow-600 dark:text-yellow-400 mb-2 uppercase tracking-wide">
                  {getGreeting()}
                </p>
                <h1 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  Welcome back, {userName}!
                </h1>
                <p className="text-sm md:text-base text-gray-600 dark:text-gray-400">
                  {getFormattedDate()}
                </p>
              </div>
              <button
                onClick={() => navigate(routes.student.quizzes)}
                className="flex items-center gap-2 px-4 py-2.5 md:px-6 md:py-3 bg-yellow-600 dark:bg-yellow-500 text-white rounded-lg font-semibold text-sm md:text-base hover:bg-yellow-700 dark:hover:bg-yellow-600 shadow-md hover:shadow-lg transition-all transform hover:scale-105"
              >
                <Plus className="h-4 w-4 md:h-5 md:w-5" />
                Take Quiz
              </button>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={BookOpen}
            title="Subjects"
            value={loadingStats ? '...' : stats.subjectsCount.toString()}
            change="all the subjects"
            iconBgColor="bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20"
            iconColor="text-rafiq-blue-600 dark:text-rafiq-blue-400"
          />
          <StatCard
            icon={FileText}
            title="Chapters"
            value={loadingStats ? '...' : stats.chaptersCount.toString()}
            change="available chapters"
            iconBgColor="bg-rafiq-green-50 dark:bg-rafiq-green-900/20"
            iconColor="text-rafiq-green-600 dark:text-rafiq-green-400"
          />
          <StatCard
            icon={HelpCircle}
            title="Quizzes Taken"
            value={loadingStats ? '...' : stats.quizzesTaken.toString()}
            change={stats.quizzesTaken > 0 ? 'total quizzes' : 'no quizzes yet'}
            iconBgColor="bg-rafiq-yellow-50 dark:bg-rafiq-yellow-900/20"
            iconColor="text-rafiq-yellow-600 dark:text-rafiq-yellow-400"
          />
          <StatCard
            icon={Award}
            title="Average Score"
            value={loadingStats ? '...' : `${stats.averageScore}%`}
            change={stats.averageScore > 0 ? 'your average' : 'no scores yet'}
            iconBgColor="bg-rafiq-orange-50 dark:bg-rafiq-orange-900/20"
            iconColor="text-rafiq-orange-600 dark:text-rafiq-orange-400"
          />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Recent Activity
                </h3>
                <button className="text-sm text-rafiq-blue-600 dark:text-rafiq-blue-400 hover:text-rafiq-blue-700 dark:hover:text-rafiq-blue-300 font-medium">
                  View all
                </button>
              </div>
              <div className="space-y-4">
                {loadingStats ? (
                  <div className="space-y-4">
                    {Array.from({ length: 3 }).map((_, index) => (
                      <div key={index} className="flex items-center gap-4">
                        <Skeleton variant="circle" width="40px" height="40px" />
                        <div className="flex-1 space-y-2">
                          <Skeleton variant="text" width="60%" height="20px" />
                          <Skeleton variant="text" width="40%" height="16px" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : recentResults.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-center py-4">No recent activity</p>
                ) : (
                  recentResults.map((result) => {
                    const totalQuestions = result.total_questions || 0
                    const correctAnswers = result.correct_answers ?? result.score ?? 0
                    const percentage = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0
                    const date = result.completed_at || result.created_at
                    const timeAgo = date ? getTimeAgo(new Date(date)) : 'Recently'
                    
                    return (
                      <ActivityItem
                        key={result.id}
                        icon={Award}
                        title="Quiz completed"
                        description={`Score: ${percentage}% (${correctAnswers}/${totalQuestions})`}
                        time={timeAgo}
                        color={percentage >= 80 ? 'green' : percentage >= 60 ? 'orange' : 'red'}
                      />
                    )
                  })
                )}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="space-y-6">
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Study Progress
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Quiz Accuracy
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {loadingStats ? '...' : `${stats.averageScore}%`}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-rafiq-green-500 h-2 rounded-full transition-all"
                    style={{ width: loadingStats ? '0%' : `${stats.averageScore}%` }}
                  ></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Quizzes Completed
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {loadingStats ? '...' : stats.quizzesTaken}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-rafiq-blue-500 h-2 rounded-full transition-all"
                    style={{ width: loadingStats ? '0%' : `${Math.min((stats.quizzesTaken / 50) * 100, 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Chapters Available
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {loadingStats ? '...' : stats.chaptersCount}
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-rafiq-yellow-500 h-2 rounded-full transition-all"
                    style={{ width: loadingStats ? '0%' : `${Math.min((stats.chaptersCount / 100) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Subjects Overview
              </h3>
              <div className="space-y-3">
                {loadingStats ? (
                  <p className="text-gray-500 dark:text-gray-400 text-center py-2 text-sm">Loading...</p>
                ) : stats.subjectsCount === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-center py-2 text-sm">No subjects available</p>
                ) : (
                  <p className="text-sm text-gray-600 dark:text-gray-400 text-center py-2">
                    {stats.subjectsCount} {stats.subjectsCount === 1 ? 'subject' : 'subjects'} available
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </>
    </DashboardLayout>
  )
}
