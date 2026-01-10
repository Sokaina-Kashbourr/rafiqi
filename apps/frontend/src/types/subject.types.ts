/**
 * Subject Types
 */

import type { Stream } from './auth.types'
import type { Question } from './question.types'

export interface Subject {
  id: number
  name: string
  stream_id: number
  stream?: Stream
  chapters?: Chapter[]
  chapters_count?: number
}

export interface Chapter {
  id: number
  name?: string // For frontend compatibility
  title: string // Backend uses title
  subject_id: number
  order?: number
  description?: string
  video_url?: string
  subject?: Subject
  questions?: Question[]
}

