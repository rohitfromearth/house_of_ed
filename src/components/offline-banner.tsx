import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useNetworkStatus } from '@/hooks/use-network-status';

export function OfflineBanner() {
  const { isConnected } = useNetworkStatus();
  const insets = useSafeAreaInsets();

  if (isConnected) {
    return null;
  }

  return (
    <View
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
      className="absolute left-0 right-0 top-0 z-50 bg-amber-600 px-4 pb-2"
      style={{ paddingTop: insets.top + 8 }}
    >
      <Text className="text-center text-sm font-medium text-white">
        You&apos;re offline. Some features may be unavailable.
      </Text>
    </View>
  );
}
