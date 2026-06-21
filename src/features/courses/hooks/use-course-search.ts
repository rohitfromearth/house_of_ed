import { useEffect, useState } from 'react';

import { useCourses } from '@/features/courses/hooks/use-courses';

const DEFAULT_DEBOUNCE_MS = 400;

export function useCourseSearch(debounceMs = DEFAULT_DEBOUNCE_MS) {
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, debounceMs);

    return () => clearTimeout(timer);
  }, [searchInput, debounceMs]);

  const coursesQuery = useCourses({
    search: debouncedSearch || undefined,
  });

  return {
    searchInput,
    setSearchInput,
    debouncedSearch,
    ...coursesQuery,
  };
}
