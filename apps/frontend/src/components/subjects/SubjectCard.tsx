'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'
import { cn } from '@/utils/helpers'
import type { Subject } from '@/types'

export interface SubjectCardProps {
  subject: Subject & { chapters_count?: number }
  icon: LucideIcon
  bgColor: string
  borderColor: string
  iconColor: string
  index: number
  onClick?: () => void
}

const SubjectCard = ({
  subject,
  icon: Icon,
  bgColor,
  borderColor,
  iconColor,
  index,
  onClick,
}: SubjectCardProps) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
      },
    },
  }

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={cn(
        'group relative flex h-[300px] w-full flex-col justify-between rounded-3xl p-8 border-2 cursor-pointer transition-all duration-300 hover:shadow-xl',
        bgColor,
        borderColor,
        'hover:border-opacity-100'
      )}
      onClick={onClick}
    >
      {/* Card Content */}
      <div className="z-10 flex flex-col items-start text-left">
        <span className="mb-8 text-sm font-mono text-gray-900/50 dark:text-gray-100/50 transition-opacity group-hover:opacity-70">
          ({String(index + 1).padStart(3, '0')})
        </span>
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ duration: 0.2 }}
        >
          <Icon className={cn('mb-auto h-12 w-12 transition-all duration-300 group-hover:scale-110', iconColor)} />
        </motion.div>
      </div>
      <div className="z-10">
        <h3 className="mb-2 text-lg font-semibold uppercase tracking-wider text-gray-900 dark:text-gray-100 transition-colors group-hover:text-gray-800 dark:group-hover:text-gray-50">
          {subject.name}
        </h3>
        <p className="text-sm text-gray-900/70 dark:text-gray-100/70 transition-opacity group-hover:opacity-100">
          {subject.chapters_count || 0} {subject.chapters_count === 1 ? 'Chapter' : 'Chapters'}
        </p>
      </div>
    </motion.div>
  )
}

export default SubjectCard
