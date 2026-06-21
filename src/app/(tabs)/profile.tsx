import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LogoutButton } from '@/features/profile/components/logout-button';
import { ProfileHeader } from '@/features/profile/components/profile-header';
import { ProfileStatCard } from '@/features/profile/components/profile-stat-card';
import { useProfile } from '@/features/profile/hooks/use-profile';

export default function ProfileScreen() {
  const {
    user,
    stats,
    isLoading,
    isLoggingOut,
    isUpdatingAvatar,
    avatarError,
    hasProfile,
    updateAvatar,
    logout,
  } = useProfile();

  if (isLoading) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-lms-background" edges={['bottom']}>
        <ActivityIndicator size="large" accessibilityLabel="Loading profile" />
        <Text className="mt-3 text-base text-gray-600">Loading profile...</Text>
      </SafeAreaView>
    );
  }

  if (!hasProfile || !user) {
    return (
      <SafeAreaView className="flex-1 bg-lms-background px-6" edges={['bottom']}>
        <View className="flex-1 items-center justify-center">
          <Text accessibilityRole="header" className="text-xl font-semibold text-gray-900">
            Profile unavailable
          </Text>
          <Text className="mt-2 text-center text-base text-gray-600">
            We couldn&apos;t load your profile details. Try signing in again.
          </Text>
          <LogoutButton loading={isLoggingOut} onPress={logout} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-lms-background" edges={['bottom']}>
      <ScrollView className="flex-1" contentContainerClassName="px-6 py-6">
        <ProfileHeader
          isUpdatingAvatar={isUpdatingAvatar}
          user={user}
          onChangeAvatar={updateAvatar}
        />

        {avatarError ? (
          <Text className="mt-3 text-center text-sm text-red-600">{avatarError}</Text>
        ) : null}

        <View className="mt-6">
          <Text accessibilityRole="header" className="mb-3 text-lg font-semibold text-gray-900">
            Statistics
          </Text>
          <View className="flex-row flex-wrap gap-3">
            <ProfileStatCard label="Courses Enrolled" value={String(stats.coursesEnrolled)} />
            <ProfileStatCard label="Bookmarks" value={String(stats.bookmarks)} />
            <ProfileStatCard label="Progress" value={stats.progress} />
          </View>
        </View>

        <LogoutButton loading={isLoggingOut} onPress={logout} />
      </ScrollView>
    </SafeAreaView>
  );
}
