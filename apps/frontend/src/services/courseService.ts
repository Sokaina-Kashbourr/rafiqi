import api from './api'
import type { Course } from '@/types/course.types'

export const courseService = {
  /**
   * Get all courses
   */
  async getAllCourses(search?: string): Promise<Course[]> {
    const params = search ? { search } : {}
    const response = await api.get<Course[]>('/student/courses', { params })
    return response.data
  },

  /**
   * Get course by ID
   */
  async getCourseById(id: number): Promise<Course> {
    const response = await api.get<Course>(`/student/courses/${id}`)
    return response.data
  },
}
