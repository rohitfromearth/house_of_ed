import { LegendList } from '@legendapp/list/react-native';
import { memo, useCallback, useMemo, type ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';

import { PulseSkeleton } from '@/components/ui/pulse-skeleton';
import { CourseCard } from '@/features/courses/components/course-card';
import { CourseSearch } from '@/features/courses/components/course-search';
import type { Course } from '@/features/courses/types/course.types';
import { CourseError } from '@/repositories/courses/course.errors';

type CourseListProps = {
  courses: Course[];
  searchInput: string;
  searchQuery: string;
  isLoading: boolean;
  isRefreshing: boolean;
  error: unknown;
  dashboardHeader?: ReactNode;
  onClearSearch?: () => void;
  onSearchChange: (text: string) => void;
  onCoursePress: (courseId: string) => void;
  onRefresh: () => void;
  onRetry: () => void;
};

function CourseCardSkeleton() {
  return (
    <View className="mb-5 overflow-hidden rounded-2xl border border-gray-200 bg-lms-surface shadow-sm">
      <PulseSkeleton className="h-[170px] bg-gray-200" />
      <View className="gap-2 p-4">
        <PulseSkeleton className="h-5 w-3/4 rounded-lg bg-gray-200" />
        <PulseSkeleton className="h-4 w-full rounded-lg bg-gray-200" />
        <PulseSkeleton className="h-4 w-5/6 rounded-lg bg-gray-200" />
        <PulseSkeleton className="h-8 w-8 rounded-full bg-gray-200" />
        <PulseSkeleton className="h-4 w-1/3 rounded-lg bg-gray-200" />
      </View>
    </View>
  );
}

function CourseListSkeleton() {
  return (
    <View>
      {Array.from({ length: 4 }, (_, index) => (
        <CourseCardSkeleton key={`skeleton-${index}`} />
      ))}
    </View>
  );
}

function BrowseCoursesSection() {
  return (
    <View className="mb-4">
      <Text accessibilityRole="header" className="text-xl font-semibold text-lms-text">
        Browse Courses
      </Text>
      <Text className="mt-1 text-sm text-lms-muted">Discover your next course</Text>
    </View>
  );
}

function getErrorMessage(error: unknown): string {
  if (!error) {
    return 'Failed to load courses.';
  }

  if (error instanceof CourseError) {
    return error.message;
  }

  return 'Failed to load courses. Please try again.';
}

export const CourseList = memo(function CourseList({
  courses,
  searchInput,
  searchQuery,
  isLoading,
  isRefreshing,
  error,
  dashboardHeader,
  onClearSearch,
  onSearchChange,
  onCoursePress,
  onRefresh,
  onRetry,
}: CourseListProps) {
  const keyExtractor = useCallback((item: Course) => item.id, []);

  const renderItem = useCallback(
    ({ item }: { item: Course }) => <CourseCard course={item} onPress={onCoursePress} />,
    [onCoursePress],
  );

  const listHeader = useMemo(
    () => (
      <View>
        {dashboardHeader}
        <CourseSearch value={searchInput} onChangeText={onSearchChange} />
        <BrowseCoursesSection />
      </View>
    ),
    [dashboardHeader, searchInput, onSearchChange],
  );

  const listEmpty = useMemo(() => {
    if (isLoading) {
      return <CourseListSkeleton />;
    }

    if (error) {
      return (
        <View className="items-center px-4 py-12">
          <Text
            accessibilityRole="header"
            className="text-center text-lg font-semibold text-lms-text"
          >
            Unable to load courses
          </Text>
          <Text className="mt-2 text-center text-base text-lms-muted">{getErrorMessage(error)}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Retry loading courses"
            className="mt-6 min-h-11 rounded-xl bg-lms-primary px-6 py-3 shadow-sm"
            onPress={onRetry}
          >
            <Text className="text-base font-semibold text-white">Retry</Text>
          </Pressable>
        </View>
      );
    }

    if (searchQuery) {
      return (
        <View className="items-center px-4 py-12">
          <Text accessibilityElementsHidden importantForAccessibility="no" className="text-6xl">
            📚
          </Text>
          <Text
            accessibilityRole="header"
            className="mt-4 text-center text-xl font-semibold text-lms-text"
          >
            No matching courses
          </Text>
          <Text className="mt-3 max-w-sm text-center text-base leading-6 text-lms-muted">
            Try a different search term.
          </Text>
          {onClearSearch ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              className="mt-6 min-h-11 rounded-xl bg-lms-primary px-6 py-3 shadow-sm"
              onPress={onClearSearch}
            >
              <Text className="text-base font-semibold text-white">Clear Search</Text>
            </Pressable>
          ) : null}
        </View>
      );
    }

    return (
      <View className="items-center px-4 py-12">
        <Text accessibilityElementsHidden importantForAccessibility="no" className="text-6xl">
          📚
        </Text>
        <Text
          accessibilityRole="header"
          className="mt-4 text-center text-xl font-semibold text-lms-text"
        >
          No courses found
        </Text>
        <Text className="mt-3 max-w-sm text-center text-base leading-6 text-lms-muted">
          There are no courses available right now. Check back soon for new learning content.
        </Text>
      </View>
    );
  }, [error, isLoading, onClearSearch, onRetry, searchQuery]);

  const listData = isLoading && courses.length === 0 ? [] : courses;

  return (
    <LegendList
      accessibilityLabel="Course catalog"
      contentContainerStyle={{
        flexGrow: 1,
        paddingHorizontal: 16,
        paddingBottom: 40,
        paddingTop: 16,
      }}
      data={listData}
      keyExtractor={keyExtractor}
      ListEmptyComponent={listEmpty}
      ListHeaderComponent={listHeader}
      recycleItems
      refreshing={isRefreshing && !isLoading}
      renderItem={renderItem}
      showsVerticalScrollIndicator={false}
      onRefresh={onRefresh}
    />
  );
});
