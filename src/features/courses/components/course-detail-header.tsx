import { Image } from 'expo-image';
import { useState } from 'react';
import { Text, View } from 'react-native';

import type { Course } from '@/features/courses/types/course.types';

type CourseDetailHeaderProps = {
  course: Course;
};

export function CourseDetailHeader({ course }: CourseDetailHeaderProps) {
  const [hasError, setHasError] = useState(false);
  const showPlaceholder = !course.thumbnail || hasError;

  return (
    <View className="overflow-hidden rounded-b-3xl bg-gray-100">
      {showPlaceholder ? (
        <View
          accessibilityLabel={`${course.title} course image placeholder`}
          className="h-64 w-full items-center justify-center bg-gray-100"
        >
          <Text className="text-5xl">📚</Text>
          <Text className="mt-2 text-sm font-medium text-lms-muted">Course Image</Text>
        </View>
      ) : (
        <Image
          accessibilityIgnoresInvertColors
          accessibilityLabel={`${course.title} course thumbnail`}
          className="h-64 w-full"
          contentFit="cover"
          source={{ uri: course.thumbnail }}
          transition={250}
          onError={() => setHasError(true)}
        />
      )}
    </View>
  );
}
