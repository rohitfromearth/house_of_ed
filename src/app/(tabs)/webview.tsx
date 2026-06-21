import { useMemo } from 'react';
import { ActivityIndicator, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useCourse } from '@/features/courses/hooks/use-course';
import { CourseWebView } from '@/features/webview/components/course-webview';
import { WebViewErrorState } from '@/features/webview/components/webview-error-state';
import { CourseError } from '@/repositories/courses/course.errors';
import { useBookmarkStore } from '@/store/bookmarks/bookmark.store';
import { useEnrollmentStore } from '@/store/enrollment/enrollment.store';

const SAMPLE_COURSE_ID = '1';

function getErrorMessage(error: unknown): string {
  if (!error) {
    return 'Failed to load course for WebView.';
  }

  if (error instanceof CourseError) {
    return error.message;
  }

  return 'Failed to load course for WebView. Please try again.';
}

export default function WebViewScreen() {
  const enrolledCourseIds = useEnrollmentStore((state) => state.enrolledCourseIds);
  const bookmarkedIds = useBookmarkStore((state) => state.bookmarkedIds);

  const courseId = useMemo(
    () => enrolledCourseIds[0] ?? bookmarkedIds[0] ?? SAMPLE_COURSE_ID,
    [bookmarkedIds, enrolledCourseIds],
  );

  const { data: course, isLoading, error, refetch } = useCourse(courseId);

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-lms-background" edges={['bottom']}>
        <ActivityIndicator accessibilityLabel="Loading course" color="#2563eb" size="large" />
        <Text className="mt-3 text-base text-gray-600">Preparing course content...</Text>
      </SafeAreaView>
    );
  }

  if (error || !course) {
    return (
        <SafeAreaView className="flex-1 bg-lms-background" edges={['bottom']}>
        <WebViewErrorState
          message={getErrorMessage(error)}
          title="Unable to load course"
          onRetry={() => {
            void refetch();
          }}
        />
      </SafeAreaView>
    );
  }

  return (
        <SafeAreaView className="flex-1 bg-lms-background" edges={['bottom']}>
      <CourseWebView course={course} />
    </SafeAreaView>
  );
}
