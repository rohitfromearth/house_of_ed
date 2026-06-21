import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

import { useWebViewMessaging } from '@/features/webview/hooks/use-webview-messaging';
import { WebViewErrorState } from '@/features/webview/components/webview-error-state';
import { buildCourseContentHtml } from '@/features/webview/templates/course-content-template';
import type { Course } from '@/features/courses/types/course.types';
import { useEnrollmentStore } from '@/store/enrollment/enrollment.store';

type CourseWebViewProps = {
  course: Course;
};

export function CourseWebView({ course }: CourseWebViewProps) {
  const webViewRef = useRef<WebView>(null);
  const [isWebViewLoading, setIsWebViewLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const isEnrolled = useEnrollmentStore((state) => state.enrolledCourseIds.includes(course.id));
  const { injectedJavaScript, handleMessage, lessonCompleted, messageError } = useWebViewMessaging(
    course.id,
  );

  const htmlContent = useMemo(
    () =>
      buildCourseContentHtml({
        title: course.title,
        instructorName: course.instructorName,
        category: course.category,
        description: course.description,
        enrolled: isEnrolled,
      }),
    [course, isEnrolled],
  );

  useEffect(() => {
    webViewRef.current?.injectJavaScript(injectedJavaScript);
  }, [injectedJavaScript]);

  const handleRetry = useCallback(() => {
    setLoadError(null);
    setIsWebViewLoading(true);
    setReloadKey((current) => current + 1);
  }, []);

  if (loadError) {
    return (
      <WebViewErrorState
        message={loadError}
        title="Failed to load course content"
        onRetry={handleRetry}
      />
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      {lessonCompleted ? (
        <View className="border-b border-green-200 bg-green-50 px-4 py-3">
          <Text className="text-center text-sm font-medium text-green-800">
            Lesson completed for {course.title}
          </Text>
        </View>
      ) : null}

      {messageError ? (
        <View className="border-b border-amber-200 bg-amber-50 px-4 py-3">
          <Text className="text-center text-sm text-amber-800">{messageError}</Text>
        </View>
      ) : null}

      <View className="relative flex-1">
        {isWebViewLoading ? (
          <View className="absolute inset-0 z-10 items-center justify-center bg-gray-50">
            <ActivityIndicator accessibilityLabel="Loading course content" color="#2563eb" size="large" />
            <Text className="mt-3 text-sm text-gray-600">Loading course content...</Text>
          </View>
        ) : null}

        <WebView
          key={`${course.id}-${reloadKey}`}
          ref={webViewRef}
          injectedJavaScript={injectedJavaScript}
          javaScriptEnabled
          originWhitelist={['about:blank']}
          source={{ html: htmlContent, baseUrl: 'about:blank' }}
          onError={() => setLoadError('Unable to render the local course content.')}
          onHttpError={() => setLoadError('Unable to render the local course content.')}
          onLoadEnd={() => setIsWebViewLoading(false)}
          onLoadStart={() => setIsWebViewLoading(true)}
          onMessage={handleMessage}
        />
      </View>
    </View>
  );
}
