'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChapterCard } from './ChapterCard'
import { cn } from '@/utils/helpers'
import type { Subject } from '@/types'
import noDataIllustration from '@/assets/images/undraw_no-data_ig65.svg'

interface Chapter {
  id: number
  name: string
  description?: string
  subject_id: number
}

interface ChapterListProps {
  chapters: Chapter[]
  subjects: Subject[]
  selectedSubjectId?: number
  onChapterClick?: (chapter: Chapter) => void
  onSubjectFilter?: (subjectId: number | null) => void
}

// Color scheme for subject filter buttons
const subjectColors = [
  'bg-rafiq-blue-100 dark:bg-rafiq-blue-900/30 text-rafiq-blue-700 dark:text-rafiq-blue-300 border-rafiq-blue-400 dark:border-rafiq-blue-500',
  'bg-rafiq-green-100 dark:bg-rafiq-green-900/30 text-rafiq-green-700 dark:text-rafiq-green-300 border-rafiq-green-400 dark:border-rafiq-green-500',
  'bg-rafiq-yellow-100 dark:bg-rafiq-yellow-900/30 text-rafiq-yellow-700 dark:text-rafiq-yellow-300 border-rafiq-yellow-400 dark:border-rafiq-yellow-500',
  'bg-rafiq-orange-100 dark:bg-rafiq-orange-900/30 text-rafiq-orange-700 dark:text-rafiq-orange-300 border-rafiq-orange-400 dark:border-rafiq-orange-500',
  'bg-rafiq-red-100 dark:bg-rafiq-red-900/30 text-rafiq-red-700 dark:text-rafiq-red-300 border-rafiq-red-400 dark:border-rafiq-red-500',
]

export default function ChapterList({
  chapters,
  subjects,
  selectedSubjectId,
  onChapterClick,
  onSubjectFilter,
}: ChapterListProps) {
  const [activeFilter, setActiveFilter] = useState<number | null>(
    selectedSubjectId || null
  )

  // Update filter when selectedSubjectId changes from URL
  useEffect(() => {
    if (selectedSubjectId !== undefined) {
      setActiveFilter(selectedSubjectId)
    } else {
      setActiveFilter(null)
    }
  }, [selectedSubjectId])

  const handleFilterClick = (subjectId: number | null) => {
    setActiveFilter(subjectId)
    onSubjectFilter?.(subjectId)
  }

  const filteredChapters = activeFilter
    ? chapters.filter((chapter) => chapter.subject_id === activeFilter)
    : chapters

  const getSubjectColor = (index: number) => {
    return subjectColors[index % subjectColors.length]
  }

  // Group chapters by subject when showing all chapters
  const groupedChapters = activeFilter
    ? null
    : subjects
        .map((subject) => ({
          subject,
          chapters: chapters.filter((chapter) => chapter.subject_id === subject.id),
        }))
        .filter((group) => group.chapters.length > 0)

  return (
    <div className="w-full">
      {/* Filter Bar */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleFilterClick(null)}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium border-2 transition-all hover:scale-105',
              activeFilter === null
                ? 'bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 border-gray-900 dark:border-gray-100'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700'
            )}
          >
            All Chapters
          </button>
          {subjects.map((subject, index) => (
            <button
              key={subject.id}
              onClick={() => handleFilterClick(subject.id)}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium border-2 transition-all hover:scale-105',
                activeFilter === subject.id
                  ? `${getSubjectColor(index)} border-2 font-semibold`
                  : `${getSubjectColor(index)} border-opacity-50 opacity-70 hover:opacity-100`
              )}
            >
              {subject.name}
            </button>
          ))}
        </div>
      </div>

      {/* Chapters Display */}
      {activeFilter ? (
        // Single subject view - grid layout
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredChapters.map((chapter) => (
            <ChapterCard
              key={chapter.id}
              chapter={chapter}
              onClick={() => onChapterClick?.(chapter)}
            />
          ))}
        </div>
      ) : (
        // All chapters view - grouped by subject with sections
        <div className="space-y-8">
          {groupedChapters?.map((group, groupIndex) => (
            <div key={group.subject.id}>
              {/* Subject Section Header */}
              <div className="mb-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                  {group.subject.name}
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {group.chapters.length} {group.chapters.length === 1 ? 'Chapter' : 'Chapters'}
                </p>
              </div>

              {/* Chapters Grid for this subject */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                {group.chapters.map((chapter) => (
                  <ChapterCard
                    key={chapter.id}
                    chapter={chapter}
                    onClick={() => onChapterClick?.(chapter)}
                  />
                ))}
              </div>

              {/* Horizontal separator between subjects (except last) */}
              {groupIndex < groupedChapters.length - 1 && (
                <hr className="border-gray-200 dark:border-gray-800 my-8" />
              )}
            </div>
          ))}
        </div>
      )}

      {filteredChapters.length === 0 && (
        <div className="text-center py-16">
          <motion.img
            src={noDataIllustration}
            alt="No chapters found"
            className="w-64 h-64 mx-auto mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              y: [0, -10, 0], // Floating animation
            }}
            transition={{ 
              opacity: { duration: 0.6 },
              scale: { duration: 0.6 },
              y: {
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            No Chapters Available
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            {activeFilter 
              ? 'There are no chapters available for the selected subject yet.' 
              : 'No chapters have been added yet. Check back soon!'}
          </p>
        </div>
      )}
    </div>
  )
}
