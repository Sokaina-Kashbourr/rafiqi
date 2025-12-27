/**
 * Quiz Types
 */

import type { Question } from './question.types'

export interface Quiz {
  id: number
  student_id: number
  chapters: number[]
  num_of_questions: number
  level: 'medium' | 'hard'
  status: 'in_progress' | 'submitted'
  created_at?: string
  updated_at?: string
}

export interface QuizWithQuestions extends Quiz {
  questions: Question[]
}

export interface CreateQuizRequest {
  chapters: number[]
  numOfQuestions: number
  level: 'medium' | 'hard'
}

export interface GenerateQuizResponse {
  message: string
  quiz_id: number
  requested: number
  count: number
  questions: Question[]
}

export interface SubmitQuizRequest {
  answers: Array<{
    question_id: number
    answer: string
  }>
}

export interface QuizAnswer {
  question_id: number
  answer: string
}

export interface Result {
  id: number
  quiz_id: number
  student_id: number
  score: number
  completed_at?: string
  created_at?: string
  updated_at?: string
  details?: ResultDetail[]
  resultDetails?: ResultDetail[] // Backend might return as resultDetails
  // Computed fields (calculated from details)
  total_questions?: number
  correct_answers?: number
}

export interface ResultDetail {
  id: number
  result_id: number
  question_id: number
  student_answer: string
  is_correct: boolean
  question?: Question
}

