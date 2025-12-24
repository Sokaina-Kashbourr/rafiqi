import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { DashboardLayout } from './components/layout/DashboardLayout'

// Auth Pages
import Login from './pages/auth/Login'

// Student Pages
import StudentDashboard from './pages/student/Dashboard'
import StudentSubjects from './pages/student/Subjects'
import StudentSubjectDetail from './pages/student/SubjectDetail'
import StudentChapterDetail from './pages/student/ChapterDetail'
import StudentChapters from './pages/student/Chapters'
const StudentQuizzes = () => <DashboardLayout userRole="student">Quizzes Page</DashboardLayout>
const StudentResults = () => <DashboardLayout userRole="student">Results Page</DashboardLayout>
const StudentCenters = () => <DashboardLayout userRole="student">Centers Page</DashboardLayout>
const StudentCourses = () => <DashboardLayout userRole="student">Courses Page</DashboardLayout>

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard'
// Add other admin pages as placeholders for now
const AdminSubjects = () => <DashboardLayout userRole="admin">Admin Subjects Page</DashboardLayout>
const AdminChapters = () => <DashboardLayout userRole="admin">Admin Chapters Page</DashboardLayout>
const AdminQuestions = () => <DashboardLayout userRole="admin">Admin Questions Page</DashboardLayout>
const AdminStudents = () => <DashboardLayout userRole="admin">Admin Students Page</DashboardLayout>
const AdminCenters = () => <DashboardLayout userRole="admin">Admin Centers Page</DashboardLayout>
const AdminStatistics = () => <DashboardLayout userRole="admin">Admin Statistics Page</DashboardLayout>

// Center Pages
import CenterDashboard from './pages/center/Dashboard'
const CenterCourses = () => <DashboardLayout userRole="center">Center Courses Page</DashboardLayout>
const CenterProfile = () => <DashboardLayout userRole="center">Center Profile Page</DashboardLayout>

function App() {
  // For now, default to student role - will be replaced with authentication later
  const defaultRole = 'student'

  return (
    <BrowserRouter>
      <Routes>
        {/* Default route */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />

        {/* Student Routes */}
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/subjects" element={<StudentSubjects />} />
        <Route path="/student/subjects/:id" element={<StudentSubjectDetail />} />
        <Route path="/student/chapters/:id" element={<StudentChapterDetail />} />
        <Route path="/student/chapters" element={<StudentChapters />} />
        <Route path="/student/quizzes" element={<StudentQuizzes />} />
        <Route path="/student/results" element={<StudentResults />} />
        <Route path="/student/centers" element={<StudentCenters />} />
        <Route path="/student/courses" element={<StudentCourses />} />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/subjects" element={<AdminSubjects />} />
        <Route path="/admin/chapters" element={<AdminChapters />} />
        <Route path="/admin/questions" element={<AdminQuestions />} />
        <Route path="/admin/students" element={<AdminStudents />} />
        <Route path="/admin/centers" element={<AdminCenters />} />
        <Route path="/admin/statistics" element={<AdminStatistics />} />

        {/* Center Routes */}
        <Route path="/center/dashboard" element={<CenterDashboard />} />
        <Route path="/center/courses" element={<CenterCourses />} />
        <Route path="/center/profile" element={<CenterProfile />} />

        {/* Legacy dashboard route for backward compatibility */}
        <Route path="/dashboard" element={<Navigate to={`/${defaultRole}/dashboard`} replace />} />

        {/* 404 */}
        <Route path="*" element={<div>404 - Page Not Found</div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
