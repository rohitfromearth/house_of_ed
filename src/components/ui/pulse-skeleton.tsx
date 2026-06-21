import { useEffect, useMemo } from 'react';
import { Animated, type ViewProps } from 'react-native';

type PulseSkeletonProps = ViewProps & {
  className?: string;
};

export function PulseSkeleton({ className, style, ...props }: PulseSkeletonProps) {
  const opacity = useMemo(() => new Animated.Value(0.45), []);

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.85,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.45,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [opacity]);

  return <Animated.View {...props} className={className} style={[style, { opacity }]} />;
}
