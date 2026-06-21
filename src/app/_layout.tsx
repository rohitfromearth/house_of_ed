import '../global.css';
import '@/lib/api/setup-api';

import { Stack } from 'expo-router';

import { AppLoadingScreen } from '@/components/app-loading-screen';
import { useAuthBootstrap } from '@/hooks/use-auth-bootstrap';
import { AppProvider } from '@/providers/app-provider';

function RootNavigator() {
  const { isBootstrapping, isAuthenticated } = useAuthBootstrap();

  if (isBootstrapping) {
    return <AppLoadingScreen />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="course/[id]" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <RootNavigator />
    </AppProvider>
  );
}
