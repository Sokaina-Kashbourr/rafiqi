/**
 * Course Types
 */

import type { Subject } from './subject.types'

export interface Center {
  id: number
  name: string
  email: string
  phone_number?: string
  location?: string
  description?: string
  img_url?: string | null
  courses?: Course[]
}

export interface Course {
  id: number
  center_id: number
  subject_id: number
  title: string
  description?: string
  teacher?: string
  start_date?: string
  end_date?: string
  status?: string
  center?: Center
  subject?: Subject
}

