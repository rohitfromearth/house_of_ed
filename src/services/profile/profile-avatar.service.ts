import * as ImagePicker from 'expo-image-picker';

import { getItem, removeItem, setItem } from '@/lib/storage/async-storage';
import { STORAGE_KEYS } from '@/lib/storage/storage-keys';

function getAvatarStorageKey(userId: string): string {
  return `${STORAGE_KEYS.PROFILE_AVATAR_URI}.${userId}`;
}

export const profileAvatarService = {
  async getLocalAvatarUri(userId: string): Promise<string | null> {
    return getItem(getAvatarStorageKey(userId));
  },

  async saveLocalAvatarUri(userId: string, uri: string): Promise<void> {
    await setItem(getAvatarStorageKey(userId), uri);
  },

  async clearLocalAvatarUri(userId: string): Promise<void> {
    await removeItem(getAvatarStorageKey(userId));
  },

  async pickAvatarFromGallery(): Promise<string | null> {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      return null;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (result.canceled || !result.assets[0]?.uri) {
      return null;
    }

    return result.assets[0].uri;
  },
};
