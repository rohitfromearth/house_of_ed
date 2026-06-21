import { memo } from 'react';

import { CourseCard } from '@/features/courses/components/course-card';
import type { Course } from '@/features/courses/types/course.types';

type BookmarkedCourseCardProps = {
  course: Course;
  onPress: (courseId: string) => void;
};

export const BookmarkedCourseCard = memo(function BookmarkedCourseCard({
  course,
  onPress,
}: BookmarkedCourseCardProps) {
  return <CourseCard course={course} onPress={onPress} />;
});
