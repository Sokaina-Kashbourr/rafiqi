/**
 * Quiz Types
 */

import type { Question } from './question.types'

export interface Quiz {
  id: number
  student_id: number
  questions: Question[]
  created_at: string
}

export interface CreateQuizRequest {
  chapter_ids: number[]
  number_of_questions: number
  level: 'medium' | 'hard'
}

export interface SubmitQuizRequest {
  answers: Record<number, string>
}

export interface Result {
  id: number
  quiz_id: number
  student_id: number
  total_questions: number
  correct_answers: number
  score: number
  created_at: string
  details?: ResultDetail[]
}

export interface ResultDetail {
  id: number
  result_id: number
  question_id: number
  student_answer: string
  is_correct: boolean
  question?: Question
}

