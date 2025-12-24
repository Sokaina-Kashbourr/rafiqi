/**
 * Route Paths Constants
 * Centralized route definitions for the application
 */

export const routes = {
  // Authentication
  auth: {
    login: '/login',
    register: '/register',
  },

  // Student Routes
  student: {
    dashboard: '/student/dashboard',
    subjects: '/student/subjects',
    subjectDetail: (id: number | string) => `/student/subjects/${id}`,
    chapterDetail: (id: number | string) => `/student/chapters/${id}`,
    quizCreate: '/student/quizzes/create',
    quizView: (id: number | string) => `/student/quizzes/${id}`,
    results: '/student/results',
    resultDetail: (id: number | string) => `/student/results/${id}`,
    centers: '/student/centers',
    centerDetail: (id: number | string) => `/student/centers/${id}`,
    courses: '/student/courses',
    courseDetail: (id: number | string) => `/student/courses/${id}`,
  },

  // Admin Routes
  admin: {
    dashboard: '/admin/dashboard',
    subjects: '/admin/subjects',
    subjectDetail: (id: number | string) => `/admin/subjects/${id}`,
    addSubject: '/admin/subjects/add',
    editSubject: (id: number | string) => `/admin/subjects/${id}/edit`,
    chapters: '/admin/chapters',
    chapterDetail: (id: number | string) => `/admin/chapters/${id}`,
    addChapter: '/admin/chapters/add',
    editChapter: (id: number | string) => `/admin/chapters/${id}/edit`,
    questions: '/admin/questions',
    questionDetail: (id: number | string) => `/admin/questions/${id}`,
    addQuestion: '/admin/questions/add',
    editQuestion: (id: number | string) => `/admin/questions/${id}/edit`,
    students: '/admin/students',
    studentDetail: (id: number | string) => `/admin/students/${id}`,
    centers: '/admin/centers',
    centerDetail: (id: number | string) => `/admin/centers/${id}`,
    centerRequests: '/admin/centers/requests',
    statistics: '/admin/statistics',
  },

  // Center Routes
  center: {
    dashboard: '/center/dashboard',
    courses: '/center/courses',
    courseDetail: (id: number | string) => `/center/courses/${id}`,
    addCourse: '/center/courses/add',
    editCourse: (id: number | string) => `/center/courses/${id}/edit`,
    profile: '/center/profile',
  },

  // Common
  notFound: '/404',
} as const

