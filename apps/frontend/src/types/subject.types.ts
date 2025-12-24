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
}

export interface Chapter {
  id: number
  name: string
  subject_id: number
  subject?: Subject
  questions?: Question[]
}

