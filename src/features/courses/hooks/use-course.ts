import { useQuery } from '@tanstack/react-query';

import { courseQueryKeys } from '@/lib/query/query-keys';
import { courseRepository } from '@/repositories/courses/course.repository';

type UseCourseOptions = {
  enabled?: boolean;
};

export function useCourse(id: string, options: UseCourseOptions = {}) {
  const { enabled = true } = options;

  return useQuery({
    queryKey: courseQueryKeys.detail(id),
    queryFn: () => courseRepository.getCourse(id),
    enabled: enabled && Boolean(id),
  });
}
