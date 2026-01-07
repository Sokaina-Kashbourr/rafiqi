import { CourseCard } from './CourseCard'
import type { Course } from '@/types/course.types'

interface CourseListProps {
  courses: Course[]
  onCourseClick?: (course: Course) => void
}

export default function CourseList({ courses, onCourseClick }: CourseListProps) {
  if (courses.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 dark:text-gray-400">No courses available</p>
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
