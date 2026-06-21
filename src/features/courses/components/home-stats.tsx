import { SymbolView } from 'expo-symbols';
import { Text, View } from 'react-native';

import { theme } from '@/constants/theme';
import { useBookmarkStore } from '@/store/bookmarks/bookmark.store';
import { useEnrollmentStore } from '@/store/enrollment/enrollment.store';

type HomeStatItemProps = {
  label: string;
  value: string;
  icon: { ios: string; android: string; web: string };
  accessibilityLabel: string;
};

function HomeStatItem({ label, value, icon, accessibilityLabel }: HomeStatItemProps) {
  return (
    <View
      accessibilityLabel={accessibilityLabel}
      className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-lms-surface p-3 shadow-sm"
    >
      <View className="mb-2 h-8 w-8 items-center justify-center rounded-full bg-blue-50">
        <SymbolView
          name={{
            ios: icon.ios,
            android: icon.android,
            web: icon.web,
          }}
          size={18}
          tintColor={theme.colors.primary}
        />
      </View>
      <Text className="text-xl font-bold text-lms-text">{value}</Text>
      <Text className="mt-1 text-xs font-medium text-lms-muted">{label}</Text>
    </View>
  );
}

export function HomeStats() {
  const enrolledCount = useEnrollmentStore((state) => state.enrolledCourseIds.length);
  const bookmarkCount = useBookmarkStore((state) => state.bookmarkedIds.length);

  return (
    <View className="mb-5 flex-row gap-3">
      <HomeStatItem
        accessibilityLabel={`Courses enrolled: ${enrolledCount}`}
        icon={{ ios: 'book.fill', android: 'menu_book', web: 'menu_book' }}
        label="Courses Enrolled"
        value={String(enrolledCount)}
      />
      <HomeStatItem
        accessibilityLabel={`Bookmarks: ${bookmarkCount}`}
        icon={{ ios: 'bookmark.fill', android: 'bookmark', web: 'bookmark' }}
        label="Bookmarks"
        value={String(bookmarkCount)}
      />
      <HomeStatItem
        accessibilityLabel="Progress: 0%"
        icon={{ ios: 'chart.bar.fill', android: 'trending_up', web: 'trending_up' }}
        label="Progress"
        value="0%"
      />
    </View>
  );
}
