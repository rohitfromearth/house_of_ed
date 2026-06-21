import { QueryClientProvider } from '@tanstack/react-query';
import { type PropsWithChildren } from 'react';
import { View } from 'react-native';

import { OfflineBanner } from '@/components/offline-banner';
import { useBookmarkNotifications } from '@/features/notifications/hooks/use-bookmark-notifications';
import { queryClient } from '@/lib/query/query-client';

function AppNotifications() {
  useBookmarkNotifications();
  return null;
}

export function AppProvider({ children }: PropsWithChildren) {
  return (
    <QueryClientProvider client={queryClient}>
      <View className="flex-1">
        <AppNotifications />
        <OfflineBanner />
        {children}
      </View>
    </QueryClientProvider>
  );
}
