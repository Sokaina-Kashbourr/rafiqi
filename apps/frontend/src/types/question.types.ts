/**
 * Question Types
 */

import type { Chapter } from './subject.types'

export interface Question {
  id: number
  chapter_id: number
  question_text: string
  question_type: 'mcq' | 'tf'
  level: 'medium' | 'hard'
  options: string[]
  correct_option: string
  chapter?: Chapter
}

