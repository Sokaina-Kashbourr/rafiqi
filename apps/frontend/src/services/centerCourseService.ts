import api from './api'
import type { Course } from '@/types/course.types'

let coursesCache: Course[] | null = null
let coursesPromise: Promise<Course[]> | null = null

export const centerCourseService = {
  /**
   * Clear the courses cache
   */
  clearCache(): void {
    coursesCache = null
    coursesPromise = null
  },

  /**
   * Get all courses for the authenticated center
   */
  async getAllCourses(forceRefresh = false): Promise<Course[]> {
    if (forceRefresh) {
      this.clearCache()
    }

    if (coursesCache && !forceRefresh) return coursesCache
    if (coursesPromise && !forceRefresh) return coursesPromise

    coursesPromise = api
      .get<Course[]>('/center/courses')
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
    const response = await api.get<Course>(`/center/courses/${id}`)
    return response.data
  },

  /**
   * Create a new course
   */
  async createCourse(data: {
    subject_id: number
    title: string
    description?: string
    teacher: string
    start_date: string
    end_date?: string
    status?: 'available' | 'done'
  }): Promise<Course> {
    const response = await api.post<{ data: Course; message: string }>('/center/courses', data)
    this.clearCache()
    return response.data.data
  },

  /**
   * Update a course
   */
  async updateCourse(
    id: number,
    data: Partial<{
      subject_id: number
      title: string
      description: string
      teacher: string
      start_date: string
      end_date: string
      status: 'available' | 'done'
    }>
  ): Promise<Course> {
    const response = await api.put<{ data: Course; message: string }>(`/center/courses/${id}`, data)
    this.clearCache()
    return response.data.data
  },

  /**
   * Delete a course
   */
  async deleteCourse(id: number): Promise<void> {
    await api.delete(`/center/courses/${id}`)
    this.clearCache()
  },
}

