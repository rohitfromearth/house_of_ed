import { Text, View } from 'react-native';

import { BookmarkButton } from '@/features/courses/components/bookmark-button';
import { EnrollmentButton } from '@/features/courses/components/enrollment-button';

type CourseDetailActionsProps = {
  courseId: string;
  isEnrolled: boolean;
  onEnroll: () => void;
};

export function CourseDetailActions({ courseId, isEnrolled, onEnroll }: CourseDetailActionsProps) {
  return (
    <View className="mt-8 gap-3 px-5 pb-8">
      {isEnrolled ? (
        <View
          accessibilityLabel="Enrolled successfully"
          className="flex-row items-center self-start rounded-full bg-green-50 px-3 py-2"
        >
          <Text className="text-sm font-semibold text-green-700">✓ Enrolled Successfully</Text>
        </View>
      ) : null}

      <View className="flex-row gap-3">
        <BookmarkButton courseId={courseId} variant="detail" />
        <EnrollmentButton isEnrolled={isEnrolled} variant="detail" onEnroll={onEnroll} />
      </View>
    </View>
  );
}
