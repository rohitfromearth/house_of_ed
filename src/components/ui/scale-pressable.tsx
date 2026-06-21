import { useMemo, type ReactNode } from 'react';
import {
  Animated,
  Pressable,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { theme } from '@/constants/theme';

type ScalePressableProps = Omit<PressableProps, 'children' | 'style'> & {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  scaleTo?: number;
};

export function ScalePressable({
  children,
  style,
  scaleTo = 0.98,
  onPressIn,
  onPressOut,
  ...props
}: ScalePressableProps) {
  const scale = useMemo(() => new Animated.Value(1), []);

  const animateScale = (value: number) => {
    Animated.timing(scale, {
      toValue: value,
      duration: theme.animation.fast,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      {...props}
      onPressIn={(event) => {
        animateScale(scaleTo);
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        animateScale(1);
        onPressOut?.(event);
      }}
    >
      <Animated.View style={[style, { transform: [{ scale }] }]}>{children}</Animated.View>
    </Pressable>
  );
}
