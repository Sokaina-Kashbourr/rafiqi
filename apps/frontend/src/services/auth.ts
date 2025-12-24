import api from './api'
import type { LoginCredentials, RegisterData, AuthResponse, Student } from '@/types'

export const authService = {
  // Student Authentication
  async studentLogin(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/student/login', credentials)
    const { token } = response.data
    if (token) {
      localStorage.setItem('token', token)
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
      localStorage.removeItem('token')
    }
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!localStorage.getItem('token')
  },

  // Get token
  getToken(): string | null {
    return localStorage.getItem('token')
  },
}

