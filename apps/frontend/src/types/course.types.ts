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
  courses?: Course[]
}

export interface Course {
  id: number
  center_id: number
  subject_id: number
  title: string
  description?: string
  start_date?: string
  end_date?: string
  center?: Center
  subject?: Subject
}

