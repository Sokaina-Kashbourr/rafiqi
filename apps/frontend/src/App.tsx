import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { DashboardLayout } from './components/layout/DashboardLayout'
import ProtectedRoute from './components/common/ProtectedRoute'

// Auth Pages
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import Landing from './pages/Landing'

// Student Pages
import StudentDashboard from './pages/student/Dashboard'
import StudentSubjects from './pages/student/Subjects'
import StudentSubjectDetail from './pages/student/SubjectDetail'
import StudentChapterDetail from './pages/student/ChapterDetail'
import StudentChapterQuestions from './pages/student/ChapterQuestions'
import StudentChapters from './pages/student/Chapters'
import StudentQuizCreate from './pages/student/QuizCreate'
import StudentQuizView from './pages/student/QuizView'
import StudentQuizzes from './pages/student/Quizzes'
const StudentResults = () => <DashboardLayout userRole="student">Results Page</DashboardLayout>
import StudentResultDetail from './pages/student/ResultDetail'
import StudentCenters from './pages/student/Centers'
import StudentCourses from './pages/student/Courses'
import StudentCourseDetail from './pages/student/CourseDetail'
import NotFound from './pages/NotFound'

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard'
import AdminStudents from './pages/admin/Students'
import EditStudent from './pages/admin/EditStudent'
import AdminCenters from './pages/admin/Centers'
import AddCenter from './pages/admin/AddCenter'
import EditCenter from './pages/admin/EditCenter'
import AdminSubjects from './pages/admin/Subjects'
import AddSubject from './pages/admin/AddSubject'
import EditSubject from './pages/admin/EditSubject'
import AdminChapters from './pages/admin/Chapters'
import AddChapter from './pages/admin/AddChapter'
import EditChapter from './pages/admin/EditChapter'
import AdminQuestions from './pages/admin/Questions'
import AddQuestion from './pages/admin/AddQuestion'
import EditQuestion from './pages/admin/EditQuestion'

// Center Pages
import CenterDashboard from './pages/center/Dashboard'
import CenterCourses from './pages/center/Courses'
import AddCourse from './pages/center/AddCourse'
import EditCourse from './pages/center/EditCourse'
import CenterProfile from './pages/center/Profile'

function App() {
  // For now, default to student role - will be replaced with authentication later
  const defaultRole = 'student'

  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Student Routes */}
        <Route element={<ProtectedRoute requiredRole="student" />}>
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/subjects" element={<StudentSubjects />} />
          <Route path="/student/subjects/:id" element={<StudentSubjectDetail />} />
          <Route path="/student/chapters/:id/questions" element={<StudentChapterQuestions />} />
          <Route path="/student/chapters/:id" element={<StudentChapterDetail />} />
          <Route path="/student/chapters" element={<StudentChapters />} />
          <Route path="/student/quizzes/create" element={<StudentQuizCreate />} />
          <Route path="/student/quizzes/:id" element={<StudentQuizView />} />
          <Route path="/student/quizzes" element={<StudentQuizzes />} />
          <Route path="/student/results/:id" element={<StudentResultDetail />} />
          <Route path="/student/results" element={<StudentResults />} />
          <Route path="/student/centers" element={<StudentCenters />} />
          <Route path="/student/courses" element={<StudentCourses />} />
          <Route path="/student/courses/:id" element={<StudentCourseDetail />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<ProtectedRoute requiredRole="admin" />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/subjects" element={<AdminSubjects />} />
          <Route path="/admin/subjects/add" element={<AddSubject />} />
          <Route path="/admin/subjects/:id/edit" element={<EditSubject />} />
          <Route path="/admin/chapters" element={<AdminChapters />} />
          <Route path="/admin/chapters/add" element={<AddChapter />} />
          <Route path="/admin/subjects/:subjectId/chapters/:chapterId/edit" element={<EditChapter />} />
          <Route path="/admin/questions" element={<AdminQuestions />} />
          <Route path="/admin/questions/add" element={<AddQuestion />} />
          <Route path="/admin/subjects/:subjectId/chapters/:chapterId/questions/:questionId/edit" element={<EditQuestion />} />
          <Route path="/admin/students" element={<AdminStudents />} />
          <Route path="/admin/students/:id/edit" element={<EditStudent />} />
          <Route path="/admin/centers" element={<AdminCenters />} />
          <Route path="/admin/centers/add" element={<AddCenter />} />
          <Route path="/admin/centers/:id/edit" element={<EditCenter />} />
        </Route>

        {/* Center Routes */}
        <Route element={<ProtectedRoute requiredRole="center" />}>
          <Route path="/center/dashboard" element={<CenterDashboard />} />
          <Route path="/center/courses" element={<CenterCourses />} />
          <Route path="/center/courses/add" element={<AddCourse />} />
          <Route path="/center/courses/:id/edit" element={<EditCourse />} />
          <Route path="/center/profile" element={<CenterProfile />} />
        </Route>

        {/* Legacy dashboard route for backward compatibility */}
        <Route path="/dashboard" element={<Navigate to={`/${defaultRole}/dashboard`} replace />} />

        {/* 404 - Not Found Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
