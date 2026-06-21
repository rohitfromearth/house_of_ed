import { useRouter } from 'expo-router';
import { useCallback } from 'react';
import { PulseSkeleton } from '@/components/ui/pulse-skeleton';
import { ActivityIndicator, FlatList, Pressable, RefreshControl, Text, View,
  type ListRenderItem,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BookmarkedCourseCard } from '@/features/bookmarks/components/bookmarked-course-card';
import { BookmarksEmptyState } from '@/features/bookmarks/components/bookmarks-empty-state';
import { useBookmarkedCourses } from '@/features/bookmarks/hooks/use-bookmarked-courses';
import type { Course } from '@/features/courses/types/course.types';
import { CourseError } from '@/repositories/courses/course.errors';

function BookmarkListSkeleton() {
  return (
    <View className="px-4 pt-4">
      {Array.from({ length: 3 }, (_, index) => (
        <View
          key={`bookmark-skeleton-${index}`}
          className="mb-5 overflow-hidden rounded-2xl border border-gray-200 bg-lms-surface shadow-sm"
        >
          <PulseSkeleton className="h-[170px] bg-gray-200" />
          <View className="gap-2 p-4">
            <PulseSkeleton className="h-5 w-3/4 rounded-lg bg-gray-200" />
            <PulseSkeleton className="h-4 w-full rounded-lg bg-gray-200" />
            <PulseSkeleton className="h-4 w-5/6 rounded-lg bg-gray-200" />
          </View>
        </View>
      ))}
    </View>
  );
}

function getErrorMessage(error: unknown): string {
  if (!error) {
    return 'Failed to load bookmarked courses.';
  }

  if (error instanceof CourseError) {
    return error.message;
  }

  return 'Failed to load bookmarked courses. Please try again.';
}

export default function BookmarksScreen() {
  const router = useRouter();
  const { courses, isLoading, isRefetching, error, refetch, isEmpty } = useBookmarkedCourses();

  const handleCoursePress = useCallback(
    (courseId: string) => {
      router.push(`/course/${courseId}`);
    },
    [router],
  );

  const handleRefresh = useCallback(() => {
    void refetch();
  }, [refetch]);

  const renderItem: ListRenderItem<Course> = useCallback(
    ({ item }) => <BookmarkedCourseCard course={item} onPress={handleCoursePress} />,
    [handleCoursePress],
  );

  const keyExtractor = useCallback((item: Course) => item.id, []);

  if (isEmpty) {
    return (
      <SafeAreaView className="flex-1 bg-lms-background" edges={['bottom']}>
        <BookmarksEmptyState />
      </SafeAreaView>
    );
  }

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 bg-lms-background" edges={['bottom']}>
        <BookmarkListSkeleton />
        <View className="absolute inset-0 items-center justify-center">
          <ActivityIndicator accessibilityLabel="Loading bookmarks" color="#2563eb" size="large" />
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView className="flex-1 bg-lms-background px-6" edges={['bottom']}>
        <View className="flex-1 items-center justify-center">
          <Text accessibilityRole="header" className="text-center text-xl font-semibold text-gray-900">
            Unable to load bookmarks
          </Text>
          <Text className="mt-2 text-center text-base text-gray-600">{getErrorMessage(error)}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Retry loading bookmarks"
            className="mt-6 rounded-xl bg-blue-600 px-6 py-3 shadow-sm"
            onPress={handleRefresh}
          >
            <Text className="text-base font-semibold text-white">Retry</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-lms-background" edges={['bottom']}>
      <FlatList
        accessibilityLabel="Bookmarked courses"
        contentContainerClassName="grow px-4 pb-10 pt-4"
        data={courses}
        keyExtractor={keyExtractor}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            tintColor="#2563eb"
            onRefresh={handleRefresh}
          />
        }
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
