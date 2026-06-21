import { memo, useCallback, useEffect, useMemo } from 'react';
import { Animated, Pressable, Text } from 'react-native';

import { theme } from '@/constants/theme';
import { useBookmarkStore } from '@/store/bookmarks/bookmark.store';

type BookmarkButtonProps = {
  courseId: string;
  variant?: 'default' | 'detail';
};

export const BookmarkButton = memo(function BookmarkButton({
  courseId,
  variant = 'default',
}: BookmarkButtonProps) {
  const isBookmarked = useBookmarkStore((state) => state.bookmarkedIds.includes(courseId));
  const toggleBookmark = useBookmarkStore((state) => state.toggleBookmark);
  const scale = useMemo(() => new Animated.Value(1), []);

  useEffect(() => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1.2,
        duration: theme.animation.fast,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: theme.animation.fast,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isBookmarked, scale]);

  const handlePress = useCallback(() => {
    toggleBookmark(courseId);
  }, [courseId, toggleBookmark]);

  const star = (
    <Animated.Text
      className={`${variant === 'detail' ? 'text-lg' : 'text-xl'} ${
        isBookmarked ? 'text-amber-500' : 'text-gray-400'
      }`}
      style={{ transform: [{ scale }] }}
    >
      {isBookmarked ? '★' : '☆'}
    </Animated.Text>
  );

  if (variant === 'detail') {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
        accessibilityState={{ selected: isBookmarked }}
        className="min-h-11 flex-1 flex-row items-center justify-center gap-2 rounded-xl border border-gray-200 bg-lms-surface py-3 shadow-sm"
        hitSlop={4}
        onPress={handlePress}
      >
        {star}
        <Text className="text-base font-semibold text-lms-text">
          {isBookmarked ? 'Saved' : 'Bookmark'}
        </Text>
      </Pressable>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
      accessibilityState={{ selected: isBookmarked }}
      className="h-11 w-11 items-center justify-center rounded-full bg-gray-50"
      hitSlop={4}
      onPress={handlePress}
    >
      {star}
    </Pressable>
  );
});
