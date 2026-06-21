export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'auth.access_token',
  REFRESH_TOKEN: 'auth.refresh_token',
  USER: 'auth.user',
  BOOKMARKS: 'bookmarks.persisted',
  ENROLLMENTS: 'enrollments.persisted',
  NOTIFICATION_BOOKMARK_MILESTONE_SENT: 'notifications.bookmark_milestone_sent',
  PROFILE_AVATAR_URI: 'profile.avatar_uri',
} as const;

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS];
