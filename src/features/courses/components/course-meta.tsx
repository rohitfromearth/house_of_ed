import { Image } from 'expo-image';
import { useState } from 'react';
import { Text, View } from 'react-native';

import type { Course } from '@/features/courses/types/course.types';

type CourseMetaProps = {
  course: Course;
};

function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function CourseMeta({ course }: CourseMetaProps) {
  const [hasAvatarError, setHasAvatarError] = useState(false);
  const initials = getInitials(course.instructorName);
  const showAvatar = course.instructorAvatar && !hasAvatarError;

  return (
    <View className="px-5 pt-6">
      <Text accessibilityRole="header" className="text-3xl font-bold leading-9 text-lms-text">
        {course.title}
      </Text>

      <View className="mt-5 flex-row items-center gap-3">
        {showAvatar ? (
          <Image
            accessibilityIgnoresInvertColors
            accessibilityLabel={`${course.instructorName} avatar`}
            className="h-12 w-12 rounded-full border-2 border-white bg-gray-100 shadow-sm"
            contentFit="cover"
            source={{ uri: course.instructorAvatar }}
            transition={200}
            onError={() => setHasAvatarError(true)}
          />
        ) : (
          <View
            accessibilityLabel={`${course.instructorName} avatar placeholder`}
            className="h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-blue-100 shadow-sm"
          >
            <Text className="text-sm font-semibold text-blue-700">{initials || '?'}</Text>
          </View>
        )}
        <View className="flex-1">
          <Text className="text-xs font-medium uppercase tracking-wide text-lms-muted">
            Instructor
          </Text>
          <Text className="mt-0.5 text-base font-semibold text-lms-text">{course.instructorName}</Text>
        </View>
      </View>

      <View className="mt-5 flex-row items-center justify-between">
        <View className="rounded-full bg-blue-50 px-3 py-1.5">
          <Text className="text-sm font-semibold capitalize text-lms-primary">{course.category}</Text>
        </View>
        <Text className="text-2xl font-bold text-lms-success">{formatPrice(course.price)}</Text>
      </View>

      <View className="mt-8 border-t border-gray-200 pt-6">
        <Text accessibilityRole="header" className="text-lg font-semibold text-lms-text">
          About this course
        </Text>
        <Text className="mt-3 text-base leading-7 text-lms-muted">{course.description}</Text>
      </View>
    </View>
  );
}
