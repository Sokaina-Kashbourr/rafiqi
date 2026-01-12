import api from './api'
import type { LoginCredentials, RegisterData, AuthResponse, Student } from '@/types'
import { subjectService } from './subjectService'
import { chapterService } from './chapterService'
import { resultService } from './resultService'
import { centerService } from './centerService'
import { courseService } from './courseService'

export const authService = {
  // General Authentication (for admin and other roles)
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post<{ access_token: string; user: any }>('/login', credentials)
    const { access_token, user } = response.data
    if (access_token) {
      localStorage.setItem('token', access_token)
    }
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
    }
    return {
      token: access_token,
      user: user,
    }
  },

  // Student Authentication
  async studentLogin(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/student/login', credentials)
    const { token, user } = response.data
    if (token) {
      localStorage.setItem('token', token)
    }
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
    }
    return response.data
  },

  async studentRegister(data: RegisterData): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/student/register', data)
    return response.data
  },

  // Center Authentication
  async centerLogin(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/center/login', credentials)
    const { token } = response.data
    if (token) {
      localStorage.setItem('token', token)
    }
    return response.data
  },

  async centerRegister(data: RegisterData): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/center/register', data)
    return response.data
  },

  // Logout
  async logout(): Promise<void> {
    try {
      await api.post('/logout')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // Clear all caches to prevent data leakage between users
      subjectService.clearCache()
      chapterService.clearCache()
      resultService.clearCache()
      centerService.clearCache()
      courseService.clearCache()
      
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!localStorage.getItem('token')
  },

  // Get user role from localStorage
  getUserRole(): 'student' | 'admin' | 'center' | null {
    try {
      const userStr = localStorage.getItem('user')
      if (!userStr) return null
      const user = JSON.parse(userStr)
      return user?.role || null
    } catch {
      return null
    }
  },

  // Get token
  getToken(): string | null {
    return localStorage.getItem('token')
  },

  // Get current authenticated student
  async getCurrentStudent(): Promise<Student> {
    const response = await api.get<Student>('/student/me')
    return response.data
  },

  // Get student profile
  async getStudentProfile(): Promise<Student> {
    const response = await api.get<Student>('/student/profile')
    return response.data
  },

  // Update student profile
  async updateStudentProfile(data: Partial<Student>): Promise<Student> {
    const response = await api.put<Student>('/student/profile', data)
    return response.data
  },
}

