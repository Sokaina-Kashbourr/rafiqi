import api from './api'
import type { Course } from '@/types/course.types'

let coursesCache: Course[] | null = null
let coursesPromise: Promise<Course[]> | null = null

export const courseService = {
  /**
   * Clear the courses cache (useful when user logs out or switches accounts)
   */
  clearCache(): void {
    coursesCache = null
    coursesPromise = null
  },

  /**
   * Get all courses
   * Caches the base list (no search). Search queries bypass cache.
   */
  async getAllCourses(search?: string, forceRefresh = false): Promise<Course[]> {
    // If searching, always fetch fresh data
    if (search) {
      const params = { search }
      const response = await api.get<Course[]>('/student/courses', { params })
      return response.data
    }

    // For base list, use cache
    if (coursesCache && !forceRefresh) return coursesCache
    if (coursesPromise && !forceRefresh) return coursesPromise

    coursesPromise = api.get<Course[]>('/student/courses')
      .then((response) => {
        coursesCache = response.data
        coursesPromise = null
        return coursesCache
      })
      .catch((error) => {
        coursesPromise = null
        throw error
      })

    return coursesPromise
  },

  /**
   * Get course by ID
   */
  async getCourseById(id: number): Promise<Course> {
    const response = await api.get<Course>(`/student/courses/${id}`)
    return response.data
  },
}
