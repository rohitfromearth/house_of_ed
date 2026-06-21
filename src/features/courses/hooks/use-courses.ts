import { useQuery } from '@tanstack/react-query';

import type { GetCoursesParams } from '@/features/courses/types/course.types';
import { courseQueryKeys } from '@/lib/query/query-keys';
import { courseRepository } from '@/repositories/courses/course.repository';

type UseCoursesOptions = GetCoursesParams & {
  enabled?: boolean;
};

export function useCourses(options: UseCoursesOptions = {}) {
  const { search, limit, skip, enabled = true } = options;

  return useQuery({
    queryKey: courseQueryKeys.list({ search, limit, skip }),
    queryFn: () => courseRepository.getCourses({ search, limit, skip }),
    enabled,
  });
}
