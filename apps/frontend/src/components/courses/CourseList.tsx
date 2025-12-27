import { motion } from 'framer-motion'
import { CourseCard } from './CourseCard'
import type { Course } from '@/types/course.types'
import noDataIllustration from '@/assets/images/undraw_no-data_ig65.svg'

interface CourseListProps {
  courses: Course[]
  onCourseClick?: (course: Course) => void
}

export default function CourseList({ courses, onCourseClick }: CourseListProps) {
  if (courses.length === 0) {
    return (
      <div className="text-center py-16">
        <motion.img
          src={noDataIllustration}
          alt="No courses found"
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
          No Courses Available
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          There are no courses available at the moment. Check back later!
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          onClick={() => onCourseClick?.(course)}
        />
      ))}
    </div>
  )
}
