import { Text, View } from 'react-native';

import { ScalePressable } from '@/components/ui/scale-pressable';
import { theme } from '@/constants/theme';

type HomeHeroCardProps = {
  onViewCourses?: () => void;
};

export function HomeHeroCard({ onViewCourses }: HomeHeroCardProps) {
  return (
    <View className="relative mb-5 overflow-hidden rounded-3xl">
      <View className="absolute inset-0 bg-lms-primary" />
      <View className="absolute inset-0 bg-lms-secondary/40" />
      <View className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10" />
      <View className="absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-white/10" />

      <View className="relative px-6 py-7">
        <Text className="text-sm font-semibold uppercase tracking-wide text-blue-100">
          Continue Learning
        </Text>
        <Text accessibilityRole="header" className="mt-2 text-2xl font-bold leading-8 text-white">
          You have completed 0% of your journey
        </Text>
        <Text className="mt-2 text-sm leading-5 text-blue-100">
          Explore courses, track bookmarks, and build your learning path.
        </Text>

        <ScalePressable
          accessibilityHint="Course catalog is available below"
          accessibilityLabel="View courses"
          accessibilityRole="button"
          className="mt-5 min-h-11 self-start rounded-xl bg-white px-5 py-3 shadow-sm"
          onPress={onViewCourses}
        >
          <Text className="text-base font-semibold" style={{ color: theme.colors.primary }}>
            View Courses
          </Text>
        </ScalePressable>
      </View>
    </View>
  );
}
