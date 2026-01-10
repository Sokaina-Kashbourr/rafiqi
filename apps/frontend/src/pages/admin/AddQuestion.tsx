import { useState, useEffect, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Button, Skeleton } from '@/components/common'
import { ArrowLeft, HelpCircle, Plus, X } from 'lucide-react'
import { adminQuestionService } from '@/services/adminQuestionService'
import { adminSubjectService } from '@/services/adminSubjectService'
import { adminChapterService } from '@/services/adminChapterService'
import { useToast } from '@/context/ToastContext'
import type { Subject } from '@/types/subject.types'
import type { ChapterWithSubject } from '@/services/adminChapterService'

export default function AddQuestion() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const subjectIdParam = searchParams.get('subjectId')
  const chapterIdParam = searchParams.get('chapterId')
  const { showToast } = useToast()
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [chapters, setChapters] = useState<ChapterWithSubject[]>([])
  const [formData, setFormData] = useState({
    subjectId: subjectIdParam ? Number(subjectIdParam) : 0,
    chapterId: chapterIdParam ? Number(chapterIdParam) : 0,
    question_text: '',
    question_type: 'mcq' as 'mcq' | 'tf',
    level: 'medium' as 'medium' | 'hard',
    options: ['', ''],
    correct_option: '',
  })
  const [errors, setErrors] = useState<{
    subjectId?: string
    chapterId?: string
    question_text?: string
    options?: string
    correct_option?: string
  }>({})
  const hasFetchedSubjectsRef = useRef(false)

  useEffect(() => {
    if (hasFetchedSubjectsRef.current) return
    hasFetchedSubjectsRef.current = true

    const fetchData = async () => {
      try {
        setFetching(true)
        const subjectsData = await adminSubjectService.getAllSubjects()
        setSubjects(subjectsData)
        if (subjectIdParam) {
          const chaptersData = await adminChapterService.getChaptersBySubject(Number(subjectIdParam))
          setChapters(chaptersData)
          if (chaptersData.length > 0 && !chapterIdParam) {
            setFormData((prev) => ({ ...prev, chapterId: chaptersData[0].id }))
          }
        }
      } catch (error: unknown) {
        console.error('Error fetching data:', error)
        showToast('Failed to load data. Please try again.', 'error')
      } finally {
        setFetching(false)
      }
    }

    fetchData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleSubjectChange = async (subjectId: number) => {
    setFormData((prev) => ({ ...prev, subjectId, chapterId: 0 }))
    try {
      const chaptersData = await adminChapterService.getChaptersBySubject(subjectId)
      setChapters(chaptersData)
      if (chaptersData.length > 0) {
        setFormData((prev) => ({ ...prev, chapterId: chaptersData[0].id }))
      }
    } catch (error: unknown) {
      console.error('Error fetching chapters:', error)
      showToast('Failed to load chapters. Please try again.', 'error')
    }
  }

  const handleAddOption = () => {
    if (formData.question_type === 'tf') {
      return // T/F questions only have 2 options
    }
    setFormData((prev) => ({
      ...prev,
      options: [...prev.options, ''],
    }))
  }

  const handleRemoveOption = (index: number) => {
    if (formData.question_type === 'tf' || formData.options.length <= 2) {
      return // T/F questions and minimum 2 options
    }
    setFormData((prev) => ({
      ...prev,
      options: prev.options.filter((_, i) => i !== index),
      correct_option: prev.correct_option === prev.options[index] ? '' : prev.correct_option,
    }))
  }

  const handleOptionChange = (index: number, value: string) => {
    setFormData((prev) => {
      const newOptions = [...prev.options]
      newOptions[index] = value
      return {
        ...prev,
        options: newOptions,
        correct_option: prev.correct_option === prev.options[index] ? value : prev.correct_option,
      }
    })
  }

  const handleQuestionTypeChange = (type: 'mcq' | 'tf') => {
    if (type === 'tf') {
      setFormData((prev) => ({
        ...prev,
        question_type: 'tf',
        options: ['True', 'False'],
        correct_option: prev.correct_option === 'True' || prev.correct_option === 'False' ? prev.correct_option : '',
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        question_type: 'mcq',
        options: prev.options.length >= 2 ? prev.options : ['', ''],
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    // Validation
    const newErrors: {
      subjectId?: string
      chapterId?: string
      question_text?: string
      options?: string
      correct_option?: string
    } = {}
    if (!formData.subjectId || formData.subjectId === 0) {
      newErrors.subjectId = 'Subject is required'
    }
    if (!formData.chapterId || formData.chapterId === 0) {
      newErrors.chapterId = 'Chapter is required'
    }
    if (!formData.question_text.trim()) {
      newErrors.question_text = 'Question text is required'
    }
    const validOptions = formData.options.filter((opt) => opt.trim())
    if (validOptions.length < 2) {
      newErrors.options = 'At least 2 options are required'
    }
    if (!formData.correct_option.trim()) {
      newErrors.correct_option = 'Correct option is required'
    } else if (!validOptions.includes(formData.correct_option)) {
      newErrors.correct_option = 'Correct option must match one of the options'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    try {
      setLoading(true)
      await adminQuestionService.createQuestion(
        formData.subjectId,
        formData.chapterId,
        {
          question_text: formData.question_text.trim(),
          question_type: formData.question_type,
          level: formData.level,
          options: validOptions,
          correct_option: formData.correct_option.trim(),
        }
      )
      showToast('Question created successfully', 'success')
      navigate(
        `/admin/questions?subjectId=${formData.subjectId}&chapterId=${formData.chapterId}`
      )
    } catch (error: unknown) {
      console.error('Error creating question:', error)
      const errorMessage =
        error instanceof Error && 'response' in error
          ? (error as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined
      showToast(errorMessage || 'Failed to create question. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout userRole="admin">
      <div className="w-full space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            leftIcon={<ArrowLeft className="h-5 w-5" />}
            onClick={() =>
              navigate(
                `/admin/questions${subjectIdParam ? `?subjectId=${subjectIdParam}${chapterIdParam ? `&chapterId=${chapterIdParam}` : ''}` : ''}`
              )
            }
          >
            Back
          </Button>
          <div className="flex items-center gap-3">
            <HelpCircle className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
            <h1 className="text-2xl md:text-3xl font-bold tracking-tighter text-gray-900 dark:text-gray-100">
              Add New Question
            </h1>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden w-full">
          {fetching ? (
            <div className="p-6 space-y-6">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-24 w-full" />
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Subject Selection */}
              <div>
                <label
                  htmlFor="subjectId"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Subject <span className="text-red-500">*</span>
                </label>
                <select
                  id="subjectId"
                  value={formData.subjectId}
                  onChange={(e) => handleSubjectChange(Number(e.target.value))}
                  className={`w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent ${
                    errors.subjectId
                      ? 'border-red-500 dark:border-red-500'
                      : 'border-gray-300 dark:border-gray-700'
                  }`}
                >
                  <option value={0}>Select a subject</option>
                  {subjects.map((subject) => (
                    <option key={subject.id} value={subject.id}>
                      {subject.name} ({subject.stream?.name || 'No Stream'})
                    </option>
                  ))}
                </select>
                {errors.subjectId && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.subjectId}</p>
                )}
              </div>

              {/* Chapter Selection */}
              <div>
                <label
                  htmlFor="chapterId"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Chapter <span className="text-red-500">*</span>
                </label>
                <select
                  id="chapterId"
                  value={formData.chapterId}
                  onChange={(e) =>
                    setFormData({ ...formData, chapterId: Number(e.target.value) })
                  }
                  disabled={!formData.subjectId || formData.subjectId === 0}
                  className={`w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed ${
                    errors.chapterId
                      ? 'border-red-500 dark:border-red-500'
                      : 'border-gray-300 dark:border-gray-700'
                  }`}
                >
                  <option value={0}>Select a chapter</option>
                  {chapters.map((chapter) => (
                    <option key={chapter.id} value={chapter.id}>
                      {chapter.title}
                    </option>
                  ))}
                </select>
                {errors.chapterId && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.chapterId}</p>
                )}
              </div>

              {/* Question Type */}
              <div>
                <label
                  htmlFor="question_type"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Question Type <span className="text-red-500">*</span>
                </label>
                <select
                  id="question_type"
                  value={formData.question_type}
                  onChange={(e) =>
                    handleQuestionTypeChange(e.target.value as 'mcq' | 'tf')
                  }
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                >
                  <option value="mcq">Multiple Choice (MCQ)</option>
                  <option value="tf">True/False</option>
                </select>
              </div>

              {/* Level */}
              <div>
                <label
                  htmlFor="level"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Difficulty Level <span className="text-red-500">*</span>
                </label>
                <select
                  id="level"
                  value={formData.level}
                  onChange={(e) =>
                    setFormData({ ...formData, level: e.target.value as 'medium' | 'hard' })
                  }
                  className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                >
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>

              {/* Question Text */}
              <div>
                <label
                  htmlFor="question_text"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Question Text <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="question_text"
                  rows={4}
                  value={formData.question_text}
                  onChange={(e) =>
                    setFormData({ ...formData, question_text: e.target.value })
                  }
                  className={`w-full px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none ${
                    errors.question_text
                      ? 'border-red-500 dark:border-red-500'
                      : 'border-gray-300 dark:border-gray-700'
                  }`}
                  placeholder="Enter the question"
                />
                {errors.question_text && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                    {errors.question_text}
                  </p>
                )}
              </div>

              {/* Options */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Options <span className="text-red-500">*</span>
                  </label>
                  {formData.question_type === 'mcq' && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      leftIcon={<Plus className="h-4 w-4" />}
                      onClick={handleAddOption}
                    >
                      Add Option
                    </Button>
                  )}
                </div>
                <div className="space-y-3">
                  {formData.options.map((option, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={option}
                        onChange={(e) => handleOptionChange(index, e.target.value)}
                        disabled={formData.question_type === 'tf'}
                        className={`flex-1 px-4 py-2.5 border rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed ${
                          formData.correct_option === option
                            ? 'border-yellow-500 dark:border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                            : 'border-gray-300 dark:border-gray-700'
                        }`}
                        placeholder={`Option ${index + 1}`}
                      />
                      <input
                        type="radio"
                        name="correct_option"
                        checked={formData.correct_option === option}
                        onChange={() =>
                          setFormData({ ...formData, correct_option: option })
                        }
                        disabled={!option.trim()}
                        className="h-5 w-5 text-yellow-600 focus:ring-yellow-500"
                      />
                      <span className="text-sm text-gray-600 dark:text-gray-400">Correct</span>
                      {formData.question_type === 'mcq' && formData.options.length > 2 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveOption(index)}
                          className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                {errors.options && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.options}</p>
                )}
                {errors.correct_option && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                    {errors.correct_option}
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    navigate(
                      `/admin/questions${subjectIdParam ? `?subjectId=${subjectIdParam}${chapterIdParam ? `&chapterId=${chapterIdParam}` : ''}` : ''}`
                    )
                  }
                  disabled={loading}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="yellow" isLoading={loading}>
                  Create Question
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
