import { useState, useEffect } from 'react'
import type { Question } from '@/types'
import { HelpCircle, CheckCircle2, Circle } from 'lucide-react'

interface QuizQuestionProps {
  question: Question
  questionNumber: number
  totalQuestions: number
  selectedAnswer: string | null
  onAnswerSelect: (answer: string) => void
  showResult?: boolean
  correctAnswer?: string
  isCorrect?: boolean
}

export default function QuizQuestion({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
  showResult = false,
  correctAnswer,
  isCorrect,
}: QuizQuestionProps) {
  const isMultipleChoice = question.question_type === 'mcq'
  const options = question.options || []

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6 md:p-8 shadow-sm">
      {/* Question Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20 rounded-lg">
            <HelpCircle className="h-5 w-5 text-rafiq-blue-600 dark:text-rafiq-blue-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-gray-500 dark:text-gray-400">
              Question {questionNumber} of {totalQuestions}
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
              {question.level.charAt(0).toUpperCase() + question.level.slice(1)} •{' '}
              {question.question_type.toUpperCase()}
            </div>
          </div>
        </div>
        {showResult && (
          <div
            className={`px-3 py-1 rounded-full text-sm font-medium ${
              isCorrect
                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300'
                : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'
            }`}
          >
            {isCorrect ? 'Correct' : 'Incorrect'}
          </div>
        )}
      </div>

      {/* Question Text */}
      <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6 text-center">
        {question.question_text}
      </h2>

      {/* Options */}
      <div className="space-y-3">
        {options.map((option, index) => {
          const isSelected = selectedAnswer === option
          const isCorrectOption = showResult && correctAnswer === option
          const isWrongSelected = showResult && isSelected && !isCorrect && option !== correctAnswer

          let optionStyle = 'border-gray-200 dark:border-gray-700 hover:border-rafiq-blue-300 dark:hover:border-rafiq-blue-600'
          let animationClass = ''
          if (showResult) {
            if (isCorrectOption) {
              optionStyle = 'border-green-500 bg-green-50 dark:bg-green-900/20'
              animationClass = 'shining-border'
            } else if (isWrongSelected) {
              optionStyle = 'border-red-500 bg-red-50 dark:bg-red-900/20'
            }
          } else if (isSelected) {
            optionStyle = 'border-rafiq-blue-500 bg-rafiq-blue-50 dark:bg-rafiq-blue-900/20'
          }

          return (
            <button
              key={index}
              type="button"
              onClick={() => !showResult && onAnswerSelect(option)}
              disabled={showResult}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all relative overflow-hidden ${
                showResult ? 'cursor-default' : 'cursor-pointer hover:shadow-md'
              } ${optionStyle} ${animationClass}`}
            >
              <div className="flex items-center gap-3">
                {isMultipleChoice ? (
                  isSelected || isCorrectOption ? (
                    <CheckCircle2
                      className={`h-5 w-5 flex-shrink-0 ${
                        isCorrectOption
                          ? 'text-green-600 dark:text-green-400'
                          : isWrongSelected
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-rafiq-blue-600 dark:text-rafiq-blue-400'
                      }`}
                    />
                  ) : (
                    <Circle className="h-5 w-5 flex-shrink-0 text-gray-400" />
                  )
                ) : (
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                      isSelected || isCorrectOption
                        ? isCorrectOption
                          ? 'border-green-600 bg-green-600'
                          : isWrongSelected
                            ? 'border-red-600 bg-red-600'
                            : 'border-rafiq-blue-600 bg-rafiq-blue-600'
                        : 'border-gray-300 dark:border-gray-600'
                    }`}
                  >
                    {(isSelected || isCorrectOption) && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                )}
                <span
                  className={`text-base ${
                    showResult && isCorrectOption
                      ? 'text-green-900 dark:text-green-100 font-medium'
                      : showResult && isWrongSelected
                        ? 'text-red-900 dark:text-red-100 font-medium'
                        : isSelected
                          ? 'text-rafiq-blue-900 dark:text-rafiq-blue-100 font-medium'
                          : 'text-gray-900 dark:text-gray-100'
                  }`}
                >
                  {option}
                </span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Explanation (shown in results) */}
      {showResult && !isCorrect && correctAnswer && (
        <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            <span className="font-semibold">Correct answer:</span> {correctAnswer}
          </p>
        </div>
      )}
    </div>
  )
}

