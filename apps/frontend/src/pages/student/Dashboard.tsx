import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { StatCard } from '@/components/common/StatCard'
import { ActivityItem } from '@/components/common/ActivityItem'
import {
  BookOpen,
  FileText,
  Award,
  HelpCircle,
  Activity,
  Bell,
} from 'lucide-react'

export default function StudentDashboard() {
  return (
    <DashboardLayout userRole="student" userName="Student Name Here" userPlan="Student Plan">
      <>
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={BookOpen}
            title="Subjects"
            value="12"
            change="all the subjects"
            iconBgColor="bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20"
            iconColor="text-rafiq-blue-600 dark:text-rafiq-blue-400"
          />
          <StatCard
            icon={FileText}
            title="Chapters"
            value="48"
            change="+8 this week"
            iconBgColor="bg-rafiq-green-50 dark:bg-rafiq-green-900/20"
            iconColor="text-rafiq-green-600 dark:text-rafiq-green-400"
          />
          <StatCard
            icon={HelpCircle}
            title="Quizzes Taken"
            value="24"
            change="+3 this week"
            iconBgColor="bg-rafiq-yellow-50 dark:bg-rafiq-yellow-900/20"
            iconColor="text-rafiq-yellow-600 dark:text-rafiq-yellow-400"
          />
          <StatCard
            icon={Award}
            title="Average Score"
            value="85%"
            change="+5% improvement"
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
                <ActivityItem
                  icon={Award}
                  title="Quiz completed"
                  description="Mathematics - Chapter 5"
                  time="2 min ago"
                  color="green"
                />
                <ActivityItem
                  icon={BookOpen}
                  title="New chapter available"
                  description="Physics - Chapter 8"
                  time="5 min ago"
                  color="blue"
                />
                <ActivityItem
                  icon={FileText}
                  title="Study material updated"
                  description="Chemistry notes revised"
                  time="10 min ago"
                  color="purple"
                />
                <ActivityItem
                  icon={Activity}
                  title="Progress milestone"
                  description="Completed 50% of Science stream"
                  time="1 hour ago"
                  color="orange"
                />
                <ActivityItem
                  icon={Bell}
                  title="New notification"
                  description="Upcoming exam reminder"
                  time="2 hours ago"
                  color="red"
                />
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
                    Completion Rate
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    65%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-rafiq-blue-500 h-2 rounded-full"
                    style={{ width: '65%' }}
                  ></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Quiz Accuracy
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    85%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-rafiq-green-500 h-2 rounded-full"
                    style={{ width: '85%' }}
                  ></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Study Hours
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    120h
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-rafiq-yellow-500 h-2 rounded-full"
                    style={{ width: '75%' }}
                  ></div>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Top Subjects
              </h3>
              <div className="space-y-3">
                {['Mathematics', 'Physics', 'Chemistry', 'Biology'].map((subject, i) => (
                  <div key={i} className="flex items-center justify-between py-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {subject}
                    </span>
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {Math.floor(Math.random() * 20 + 80)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </>
    </DashboardLayout>
  )
}
