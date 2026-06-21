import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';

import type { User } from '@/types/auth.types';

type ProfileHeaderProps = {
  user: User;
  isUpdatingAvatar?: boolean;
  onChangeAvatar?: () => void;
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function ProfileHeader({
  user,
  isUpdatingAvatar = false,
  onChangeAvatar,
}: ProfileHeaderProps) {
  const initials = getInitials(user.name);

  const avatarContent = user.image ? (
    <Image
      accessibilityLabel={`${user.name} profile photo`}
      className="h-[108px] w-[108px] rounded-full bg-gray-100"
      contentFit="cover"
      source={{ uri: user.image }}
      transition={250}
    />
  ) : (
    <View
      accessibilityLabel={`${user.name} profile photo placeholder`}
      className="h-[108px] w-[108px] items-center justify-center rounded-full bg-blue-100"
    >
      <Text className="text-3xl font-semibold text-blue-700">{initials || '?'}</Text>
    </View>
  );

  return (
    <View className="items-center rounded-2xl border border-gray-200 bg-lms-surface px-6 py-8 shadow-sm">
      <View className="rounded-full border-4 border-blue-100 p-0.5">
        {onChangeAvatar ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Change profile photo"
            accessibilityState={{ busy: isUpdatingAvatar, disabled: isUpdatingAvatar }}
            className="relative"
            disabled={isUpdatingAvatar}
            onPress={onChangeAvatar}
          >
            {avatarContent}
            {isUpdatingAvatar ? (
              <View className="absolute inset-0 items-center justify-center rounded-full bg-black/40">
                <ActivityIndicator color="#ffffff" />
              </View>
            ) : (
              <View className="absolute bottom-1 right-1 h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-lms-primary shadow-sm">
                <SymbolView
                  name={{
                    ios: 'pencil',
                    android: 'edit',
                    web: 'edit',
                  }}
                  size={16}
                  tintColor="#FFFFFF"
                />
              </View>
            )}
          </Pressable>
        ) : (
          avatarContent
        )}
      </View>

      <Text accessibilityRole="header" className="mt-5 text-2xl font-bold text-lms-text">
        {user.name}
      </Text>
      <Text className="mt-1 text-base text-lms-muted">@{user.username ?? 'unknown'}</Text>
      <Text className="mt-1 text-base text-lms-muted">{user.email}</Text>
      <View className="mt-3 rounded-full bg-gray-100 px-3 py-1">
        <Text className="text-sm font-medium capitalize text-lms-muted">{user.role}</Text>
      </View>
    </View>
  );
}
