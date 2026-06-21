import { useRouter } from 'expo-router';
import { Text, View } from 'react-native';

import { ScalePressable } from '@/components/ui/scale-pressable';

export function BookmarksEmptyState() {
  const router = useRouter();

  return (
    <View className="flex-1 items-center justify-center px-6 py-12">
      <Text accessibilityElementsHidden importantForAccessibility="no" className="text-6xl">
        ⭐
      </Text>
      <Text accessibilityRole="header" className="mt-4 text-center text-xl font-semibold text-lms-text">
        No bookmarks yet
      </Text>
      <Text className="mt-3 max-w-sm text-center text-base leading-6 text-lms-muted">
        Browse courses and save favorites to build your personal learning list.
      </Text>
      <ScalePressable
        accessibilityRole="button"
        accessibilityLabel="Browse courses"
        className="mt-6 min-h-11 rounded-xl bg-lms-primary px-6 py-3 shadow-sm"
        onPress={() => router.push('/(tabs)/home')}
      >
        <Text className="text-base font-semibold text-white">Browse Courses</Text>
      </ScalePressable>
    </View>
  );
}
