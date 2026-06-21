import { useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { authService } from '@/services/auth/auth.service';
import { profileAvatarService } from '@/services/profile/profile-avatar.service';
import { useAuthStore } from '@/store/auth/auth.store';
import { useBookmarkStore } from '@/store/bookmarks/bookmark.store';
import { useEnrollmentStore } from '@/store/enrollment/enrollment.store';
import type { User } from '@/types/auth.types';

export type ProfileStats = {
  coursesEnrolled: number;
  bookmarks: number;
  progress: string;
};

export function useProfile() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isStoreLoading = useAuthStore((state) => state.loading);
  const bookmarkedIds = useBookmarkStore((state) => state.bookmarkedIds);
  const enrolledCourseIds = useEnrollmentStore((state) => state.enrolledCourseIds);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [localAvatarUri, setLocalAvatarUri] = useState<string | null>(null);
  const [isUpdatingAvatar, setIsUpdatingAvatar] = useState(false);
  const [avatarError, setAvatarError] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.id) {
      return;
    }

    let isMounted = true;

    void profileAvatarService.getLocalAvatarUri(user.id).then((uri) => {
      if (isMounted) {
        setLocalAvatarUri(uri);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [user?.id]);

  const stats = useMemo<ProfileStats>(
    () => ({
      coursesEnrolled: enrolledCourseIds.length,
      bookmarks: bookmarkedIds.length,
      progress: '0%',
    }),
    [bookmarkedIds.length, enrolledCourseIds.length],
  );

  const displayUser = useMemo<User | null>(() => {
    if (!user) {
      return null;
    }

    return {
      ...user,
      image: localAvatarUri ?? user.image,
    };
  }, [localAvatarUri, user]);

  const isLoading = isStoreLoading || (isAuthenticated && !user);
  const hasProfile = Boolean(displayUser);

  const updateAvatar = useCallback(async () => {
    if (!user?.id) {
      return;
    }

    setAvatarError(null);
    setIsUpdatingAvatar(true);

    try {
      const uri = await profileAvatarService.pickAvatarFromGallery();

      if (!uri) {
        return;
      }

      await profileAvatarService.saveLocalAvatarUri(user.id, uri);
      setLocalAvatarUri(uri);
    } catch {
      setAvatarError('Unable to update profile photo. Please try again.');
    } finally {
      setIsUpdatingAvatar(false);
    }
  }, [user]);

  const logout = async () => {
    setIsLoggingOut(true);

    try {
      if (user?.id) {
        await profileAvatarService.clearLocalAvatarUri(user.id);
      }

      await authService.logout();
      setLocalAvatarUri(null);
      router.replace('/(auth)/login');
    } finally {
      setIsLoggingOut(false);
    }
  };

  return {
    user: displayUser,
    stats,
    isLoading,
    isLoggingOut,
    isUpdatingAvatar,
    avatarError,
    hasProfile,
    updateAvatar,
    logout,
  };
}
