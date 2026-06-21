import { Image } from 'expo-image';
import { memo, useCallback, useState } from 'react';
import { Text, View } from 'react-native';

import { ScalePressable } from '@/components/ui/scale-pressable';
import { BookmarkButton } from '@/features/courses/components/bookmark-button';
import type { Course } from '@/features/courses/types/course.types';

type CourseCardProps = {
  course: Course;
  onPress: (courseId: string) => void;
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

type CourseThumbnailProps = {
  title: string;
  thumbnail?: string;
};

function CourseThumbnail({ title, thumbnail }: CourseThumbnailProps) {
  const [hasError, setHasError] = useState(false);
  const showPlaceholder = !thumbnail || hasError;

  if (showPlaceholder) {
    return (
      <View
        accessibilityLabel={`${title} course image placeholder`}
        className="h-[170px] w-full items-center justify-center rounded-t-2xl bg-gray-100"
      >
        <Text className="text-4xl">📚</Text>
        <Text className="mt-2 text-sm font-medium text-lms-muted">Course Image</Text>
      </View>
    );
  }

  return (
    <View className="h-[170px] w-full overflow-hidden rounded-t-2xl bg-gray-100">
      <Image
        accessibilityIgnoresInvertColors
        accessibilityLabel={`${title} course thumbnail`}
        className="h-full w-full"
        contentFit="cover"
        source={{ uri: thumbnail }}
        transition={200}
        onError={() => setHasError(true)}
      />
    </View>
  );
}

type InstructorRowProps = {
  instructorAvatar?: string;
  instructorName: string;
};

function InstructorRow({ instructorAvatar, instructorName }: InstructorRowProps) {
  const [hasAvatarError, setHasAvatarError] = useState(false);
  const initials = getInitials(instructorName);
  const showAvatar = instructorAvatar && !hasAvatarError;

  return (
    <View className="flex-row items-center gap-2">
      {showAvatar ? (
        <Image
          accessibilityIgnoresInvertColors
          accessibilityLabel={`${instructorName} avatar`}
          className="h-8 w-8 rounded-full bg-gray-100"
          contentFit="cover"
          source={{ uri: instructorAvatar }}
          transition={200}
          onError={() => setHasAvatarError(true)}
        />
      ) : (
        <View
          accessibilityLabel={`${instructorName} avatar placeholder`}
          className="h-8 w-8 items-center justify-center rounded-full bg-blue-100"
        >
          <Text className="text-xs font-semibold text-blue-700">{initials || '?'}</Text>
        </View>
      )}
      <Text className="flex-1 text-sm text-lms-muted">By {instructorName}</Text>
    </View>
  );
}

export const CourseCard = memo(function CourseCard({ course, onPress }: CourseCardProps) {
  const handlePress = useCallback(() => {
    onPress(course.id);
  }, [course.id, onPress]);

  return (
    <View className="mb-5 overflow-hidden rounded-2xl border border-gray-200 bg-lms-surface shadow-sm">
      <ScalePressable
        accessibilityHint="Opens course details"
        accessibilityLabel={`${course.title}, ${formatPrice(course.price)}`}
        accessibilityRole="button"
        onPress={handlePress}
      >
        <CourseThumbnail thumbnail={course.thumbnail} title={course.title} />

        <View className="gap-2 p-4 pb-2">
          <Text className="text-lg font-semibold text-lms-text" numberOfLines={2}>
            {course.title}
          </Text>

          <Text className="text-sm leading-5 text-lms-muted" numberOfLines={2}>
            {course.description}
          </Text>

          <InstructorRow
            instructorAvatar={course.instructorAvatar}
            instructorName={course.instructorName}
          />

          <View className="self-start rounded-full bg-gray-100 px-2.5 py-1">
            <Text className="text-xs font-medium capitalize text-lms-muted">{course.category}</Text>
          </View>
        </View>
      </ScalePressable>

      <View className="flex-row items-center justify-between px-4 pb-4">
        <ScalePressable
          accessibilityHint="Opens course details"
          accessibilityLabel={`${course.title}, ${formatPrice(course.price)}`}
          accessibilityRole="button"
          onPress={handlePress}
        >
          <Text className="text-base font-semibold text-lms-success">{formatPrice(course.price)}</Text>
        </ScalePressable>
        <BookmarkButton courseId={course.id} />
      </View>
    </View>
  );
});
