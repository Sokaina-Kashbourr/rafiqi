import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { StatCard } from '@/components/common/StatCard'
import { ActivityItem } from '@/components/common/ActivityItem'
import {
  BookOpen,
  Users,
  Building2,
  BarChart3,
  DollarSign,
  ShoppingCart,
  Package,
  Activity,
  Bell,
} from 'lucide-react'

export default function AdminDashboard() {
  return (
    <DashboardLayout userRole="admin" userName="Admin Name Here" userPlan="Admin Plan">
      <div>
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={Users}
            title="Total Students"
            value="1,234"
            change="+12% from last month"
            iconBgColor="bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20"
            iconColor="text-rafiq-blue-600 dark:text-rafiq-blue-400"
          />
          <StatCard
            icon={BookOpen}
            title="Subjects"
            value="24"
            change="+2 new this month"
            iconBgColor="bg-rafiq-green-50 dark:bg-rafiq-green-900/20"
            iconColor="text-rafiq-green-600 dark:text-rafiq-green-400"
          />
          <StatCard
            icon={Building2}
            title="Centers"
            value="45"
            change="+3 pending approval"
            iconBgColor="bg-rafiq-yellow-50 dark:bg-rafiq-yellow-900/20"
            iconColor="text-rafiq-yellow-600 dark:text-rafiq-yellow-400"
          />
          <StatCard
            icon={BarChart3}
            title="Active Quizzes"
            value="156"
            change="+8% this week"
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
                  icon={Users}
                  title="New student registered"
                  description="john.doe@example.com joined"
                  time="2 min ago"
                  color="green"
                />
                <ActivityItem
                  icon={Building2}
                  title="Center request pending"
                  description="ABC Learning Center awaiting approval"
                  time="5 min ago"
                  color="blue"
                />
                <ActivityItem
                  icon={BookOpen}
                  title="Subject updated"
                  description="Mathematics curriculum revised"
                  time="10 min ago"
                  color="purple"
                />
                <ActivityItem
                  icon={Activity}
                  title="System maintenance"
                  description="Scheduled backup completed"
                  time="1 hour ago"
                  color="orange"
                />
                <ActivityItem
                  icon={Bell}
                  title="New notification"
                  description="Monthly statistics report ready"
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
                Platform Stats
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    User Growth
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    12%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-rafiq-blue-500 h-2 rounded-full"
                    style={{ width: '12%' }}
                  ></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Content Usage
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    78%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-rafiq-green-500 h-2 rounded-full"
                    style={{ width: '78%' }}
                  ></div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Quiz Completion
                  </span>
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    92%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-rafiq-yellow-500 h-2 rounded-full"
                    style={{ width: '92%' }}
                  ></div>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Pending Actions
              </h3>
              <div className="space-y-3">
                {['Center Approvals', 'Content Reviews', 'User Reports', 'System Updates'].map(
                  (action, i) => (
                    <div key={i} className="flex items-center justify-between py-2">
                      <span className="text-sm text-gray-600 dark:text-gray-400">{action}</span>
                      <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        {Math.floor(Math.random() * 10 + 1)}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
