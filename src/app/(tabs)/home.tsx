import { Stack, useRouter } from 'expo-router';
import { useCallback, useMemo } from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CourseList } from '@/features/courses/components/course-list';
import { HomeHeroCard } from '@/features/courses/components/home-hero-card';
import { HomeStats } from '@/features/courses/components/home-stats';
import { useCourseSearch } from '@/features/courses/hooks/use-course-search';
import { useAuthStore } from '@/store/auth/auth.store';

function getGreetingName(name?: string, username?: string): string {
  const firstName = name?.split(' ').filter(Boolean)[0];

  if (firstName) {
    return firstName;
  }

  if (username) {
    return username;
  }

  return 'Learner';
}

export default function HomeScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const greetingName = getGreetingName(user?.name, user?.username);

  const {
    searchInput,
    setSearchInput,
    debouncedSearch,
    data,
    isLoading,
    isRefetching,
    error,
    refetch,
  } = useCourseSearch();

  const handleCoursePress = useCallback(
    (courseId: string) => {
      router.push(`/course/${courseId}`);
    },
    [router],
  );

  const handleRefresh = useCallback(() => {
    void refetch();
  }, [refetch]);

  const handleClearSearch = useCallback(() => {
    setSearchInput('');
  }, [setSearchInput]);

  const dashboardHeader = useMemo(
    () => (
      <View className="pt-2">
        <Text className="text-sm font-medium text-lms-muted">Welcome back,</Text>
        <Text accessibilityRole="header" className="mt-1 text-3xl font-bold text-lms-text">
          {greetingName}
        </Text>
        <Text className="mt-2 text-base text-lms-muted">Browse and continue learning.</Text>
        <View className="mt-6">
          <HomeHeroCard />
        </View>
        <View className="mt-1">
          <HomeStats />
        </View>
      </View>
    ),
    [greetingName],
  );

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView className="flex-1 bg-lms-background" edges={['top', 'bottom']}>
        <CourseList
          courses={data?.courses ?? []}
          dashboardHeader={dashboardHeader}
          error={error}
          isLoading={isLoading}
          isRefreshing={isRefetching}
          searchInput={searchInput}
          searchQuery={debouncedSearch}
          onClearSearch={handleClearSearch}
          onCoursePress={handleCoursePress}
          onRefresh={handleRefresh}
          onRetry={handleRefresh}
          onSearchChange={setSearchInput}
        />
      </SafeAreaView>
    </>
  );
}
