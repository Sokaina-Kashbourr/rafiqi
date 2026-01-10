import api from './api'
import type { Student } from '@/types/auth.types'

export const studentService = {
  /**
   * Get all students (admin only)
   */
  async getAllStudents(): Promise<Student[]> {
    const response = await api.get<Student[]>('/admin/students')
    return response.data
  },

  /**
   * Get a single student by ID
   */
  async getStudentById(id: number): Promise<Student> {
    const response = await api.get<Student>(`/admin/students/${id}`)
    return response.data
  },

  /**
   * Delete a student
   */
  async deleteStudent(id: number): Promise<void> {
    await api.delete(`/admin/students/${id}`)
  },

  /**
   * Update a student
   */
  async updateStudent(id: number, data: Partial<Student>): Promise<Student> {
    const response = await api.put<Student>(`/admin/students/${id}`, data)
    return response.data
  },
}

