import { memo, useCallback, useMemo } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';

import { ScalePressable } from '@/components/ui/scale-pressable';
import { theme } from '@/constants/theme';

type EnrollmentButtonProps = {
  isEnrolled: boolean;
  onEnroll: () => void;
  variant?: 'full' | 'detail';
};

export const EnrollmentButton = memo(function EnrollmentButton({
  isEnrolled,
  onEnroll,
  variant = 'full',
}: EnrollmentButtonProps) {
  const feedbackScale = useMemo(() => new Animated.Value(1), []);

  const handlePress = useCallback(() => {
    if (isEnrolled) {
      return;
    }

    Animated.sequence([
      Animated.timing(feedbackScale, {
        toValue: 0.96,
        duration: theme.animation.fast,
        useNativeDriver: true,
      }),
      Animated.timing(feedbackScale, {
        toValue: 1,
        duration: theme.animation.fast,
        useNativeDriver: true,
      }),
    ]).start();

    onEnroll();
  }, [feedbackScale, isEnrolled, onEnroll]);

  if (variant === 'detail') {
    return (
      <Animated.View className="min-h-11 flex-1" style={{ transform: [{ scale: feedbackScale }] }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isEnrolled ? 'Enrolled in course' : 'Enroll in course'}
          accessibilityState={{ disabled: isEnrolled }}
          className={`min-h-11 items-center justify-center rounded-xl px-4 py-3 shadow-sm ${
            isEnrolled ? 'bg-green-100' : 'bg-lms-primary'
          }`}
          disabled={isEnrolled}
          onPress={handlePress}
        >
          <Text
            className={`text-base font-semibold ${isEnrolled ? 'text-green-800' : 'text-white'}`}
          >
            {isEnrolled ? 'Enrolled' : 'Enroll'}
          </Text>
        </Pressable>
      </Animated.View>
    );
  }

  return (
    <View className="mt-8 px-4 pb-6">
      <ScalePressable
        accessibilityRole="button"
        accessibilityLabel={isEnrolled ? 'Enrolled in course' : 'Enroll in course'}
        accessibilityState={{ disabled: isEnrolled }}
        className={`min-h-11 items-center justify-center rounded-xl py-4 shadow-sm ${
          isEnrolled ? 'bg-green-100' : 'bg-lms-primary'
        }`}
        disabled={isEnrolled}
        onPress={handlePress}
      >
        <Text className={`text-base font-semibold ${isEnrolled ? 'text-green-800' : 'text-white'}`}>
          {isEnrolled ? 'Enrolled' : 'Enroll Now'}
        </Text>
      </ScalePressable>
    </View>
  );
});
