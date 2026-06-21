export const NOTIFICATION_IDENTIFIERS = {
  BOOKMARK_MILESTONE: 'bookmark-milestone-5',
  RE_ENGAGEMENT: 're-engagement-reminder',
} as const;

export const NOTIFICATION_COPY = {
  BOOKMARK_MILESTONE: {
    title: 'Bookmark milestone',
    body: "Great job! You've bookmarked 5 courses.",
  },
  RE_ENGAGEMENT: {
    title: 'Keep learning',
    body: 'Continue your learning journey.',
  },
} as const;

export const BOOKMARK_MILESTONE_COUNT = 5;

export const RE_ENGAGEMENT_DELAY_SECONDS = 24 * 60 * 60;

export type NotificationFailureReason =
  | 'permission_denied'
  | 'scheduling_failed'
  | 'unsupported_platform';

export type NotificationResult =
  | { ok: true }
  | { ok: false; reason: NotificationFailureReason; message?: string };

export type NotificationPermissionStatus = 'granted' | 'denied' | 'undetermined';
