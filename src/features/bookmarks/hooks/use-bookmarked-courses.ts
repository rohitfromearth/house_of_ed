import { useQueries } from '@tanstack/react-query';
import { useCallback, useMemo } from 'react';

import type { Course } from '@/features/courses/types/course.types';
import { courseQueryKeys } from '@/lib/query/query-keys';
import { courseRepository } from '@/repositories/courses/course.repository';
import { useBookmarkStore } from '@/store/bookmarks/bookmark.store';

export function useBookmarkedCourses() {
  const bookmarkedIds = useBookmarkStore((state) => state.bookmarkedIds);

  const queries = useQueries({
    queries: bookmarkedIds.map((id) => ({
      queryKey: courseQueryKeys.detail(id),
      queryFn: () => courseRepository.getCourse(id),
      enabled: Boolean(id),
    })),
  });

  const courses = useMemo(
    () =>
      bookmarkedIds
        .map((_, index) => queries[index]?.data)
        .filter((course): course is Course => course !== undefined),
    [bookmarkedIds, queries],
  );

  const isLoading =
    bookmarkedIds.length > 0 && queries.length > 0 && queries.every((query) => query.isPending);

  const isRefetching = queries.some((query) => query.isFetching && !query.isPending);

  const error = useMemo(() => {
    if (isLoading || courses.length > 0) {
      return null;
    }

    return queries.find((query) => query.error)?.error ?? null;
  }, [courses.length, isLoading, queries]);

  const refetch = useCallback(async () => {
    await Promise.all(queries.map((query) => query.refetch()));
  }, [queries]);

  return {
    bookmarkedIds,
    courses,
    isLoading,
    isRefetching,
    error,
    refetch,
    isEmpty: bookmarkedIds.length === 0,
  };
}
