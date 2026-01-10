/**
 * Authentication Types
 */

export type UserRole = 'student' | 'admin' | 'center'

export interface User {
  id: number
  name: string
  username: string
  email?: string
  role: UserRole
}

export interface Student extends User {
  stream?: Stream
  stream_id?: number
  city?: string
  school_name?: string
  phone_number?: string
  student?: {
    id: number
    email: string
    city?: string
    school_name?: string
    phone_number?: string
    stream_id?: number
    stream?: Stream
  }
}

export interface Stream {
  id: number
  name: 'science' | 'literature'
  description?: string
}

export interface Center extends User {
  status?: 'pending' | 'approve' | 'blocked'
  location?: string
  description?: string
  phone_number?: string
  center?: {
    id: number
    location?: string
    description?: string
    phone_number?: string
    img_url?: string
  }
}

export interface LoginCredentials {
  username: string
  password: string
}

export interface RegisterData {
  name: string
  username: string
  email?: string
  password: string
  stream?: 'science' | 'literature'
  // Center specific
  location?: string
  phone_number?: string
  description?: string
}

export interface AuthResponse {
  token: string
  user?: User
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
}

