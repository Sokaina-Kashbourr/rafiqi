'use client'

import { useInView } from 'framer-motion'
import { motion } from 'framer-motion'
import { useRef } from 'react'
import {
  BookOpen,
  Calculator,
  Atom,
  FlaskConical,
  Microscope,
  Globe,
  History,
  Code,
  Paintbrush,
  Music,
  Languages,
  FileText,
  type LucideIcon,
} from 'lucide-react'
import SubjectCard from './SubjectCard'
import type { Subject } from '@/types'
import noDataIllustration from '@/assets/images/undraw_no-data_ig65.svg'

// Define color combinations using Rafiq brand colors
// Format: { bg: light shade, border: brighter shade, icon: medium shade }
const colorSchemes = [
  {
    bg: 'bg-rafiq-blue-50 dark:bg-rafiq-blue-900/30',
    border: 'border-rafiq-blue-400 dark:border-rafiq-blue-500',
    icon: 'text-rafiq-blue-600 dark:text-rafiq-blue-400',
  },
  {
    bg: 'bg-rafiq-green-50 dark:bg-rafiq-green-900/30',
    border: 'border-rafiq-green-400 dark:border-rafiq-green-500',
    icon: 'text-rafiq-green-600 dark:text-rafiq-green-400',
  },
  {
    bg: 'bg-rafiq-yellow-50 dark:bg-rafiq-yellow-900/30',
    border: 'border-rafiq-yellow-400 dark:border-rafiq-yellow-500',
    icon: 'text-rafiq-yellow-600 dark:text-rafiq-yellow-400',
  },
  {
    bg: 'bg-rafiq-orange-50 dark:bg-rafiq-orange-900/30',
    border: 'border-rafiq-orange-400 dark:border-rafiq-orange-500',
    icon: 'text-rafiq-orange-600 dark:text-rafiq-orange-400',
  },
  {
    bg: 'bg-rafiq-red-50 dark:bg-rafiq-red-900/30',
    border: 'border-rafiq-red-400 dark:border-rafiq-red-500',
    icon: 'text-rafiq-red-600 dark:text-rafiq-red-400',
  },
]

// Map subjects to icons (you can customize this)
const subjectIcons: Record<string, LucideIcon> = {
  Mathematics: Calculator,
  Physics: Atom,
  Chemistry: FlaskConical,
  Biology: Microscope,
  History: History,
  Geography: Globe,
  Computer: Code,
  Art: Paintbrush,
  Music: Music,
  English: Languages,
  Arabic: Languages,
  Literature: FileText,
}

interface SubjectListProps {
  subjects: (Subject & { chapters_count?: number })[]
  onSubjectClick?: (subject: Subject) => void
}

export default function SubjectList({ subjects, onSubjectClick }: SubjectListProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const getIcon = (subjectName: string): LucideIcon => {
    // Try to find exact match first
    if (subjectIcons[subjectName]) {
      return subjectIcons[subjectName]
    }
    
    // Try to find partial match
    const normalizedName = subjectName.toLowerCase()
    for (const [key, icon] of Object.entries(subjectIcons)) {
      if (normalizedName.includes(key.toLowerCase())) {
        return icon
      }
    }
    
    // Default icon
    return BookOpen
  }

  const getColorScheme = (index: number) => {
    return colorSchemes[index % colorSchemes.length]
  }

  return (
    <div className="w-full">
      <div className="text-left w-full mb-8">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tighter text-gray-900 dark:text-gray-100">
          Subjects.
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Select a subject to view its chapters
        </p>
      </div>

      <div
        ref={ref}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {subjects.map((subject, index) => {
          const colorScheme = getColorScheme(index)
          return (
            <SubjectCard
              key={subject.id}
              subject={subject}
              icon={getIcon(subject.name)}
              bgColor={colorScheme.bg}
              borderColor={colorScheme.border}
              iconColor={colorScheme.icon}
              index={index}
              onClick={() => onSubjectClick?.(subject)}
            />
          )
        })}
      </div>

      {subjects.length === 0 && (
        <div className="text-center py-16">
          <motion.img
            src={noDataIllustration}
            alt="No subjects found"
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
            No Subjects Available
          </h3>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Subjects will appear here once they are added to the platform.
          </p>
        </div>
      )}
    </div>
  )
}
