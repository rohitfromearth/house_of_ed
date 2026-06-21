import Constants from 'expo-constants';
import { Platform } from 'react-native';

import { getItem, setItem } from '@/lib/storage/async-storage';
import { STORAGE_KEYS } from '@/lib/storage/storage-keys';
import {
  BOOKMARK_MILESTONE_COUNT,
  NOTIFICATION_COPY,
  NOTIFICATION_IDENTIFIERS,
  RE_ENGAGEMENT_DELAY_SECONDS,
  type NotificationPermissionStatus,
  type NotificationResult,
} from '@/services/notifications/notification.types';

const ANDROID_DEFAULT_CHANNEL_ID = 'default';

type ExpoNotifications = typeof import('expo-notifications');

let isConfigured = false;
let notificationsModule: ExpoNotifications | null | undefined;

function isNotificationsSupported(): boolean {
  if (Platform.OS !== 'ios' && Platform.OS !== 'android') {
    return false;
  }

  // expo-notifications throws on import in Expo Go on Android (SDK 53+).
  if (Platform.OS === 'android' && Constants.appOwnership === 'expo') {
    return false;
  }

  return true;
}

function getNotificationsModule(): ExpoNotifications | null {
  if (!isNotificationsSupported()) {
    return null;
  }

  if (notificationsModule === undefined) {
    try {
      notificationsModule = require('expo-notifications') as ExpoNotifications;
    } catch {
      notificationsModule = null;
    }
  }

  return notificationsModule;
}

function toPermissionStatus(status: string): NotificationPermissionStatus {
  if (status === 'granted') {
    return 'granted';
  }

  if (status === 'denied') {
    return 'denied';
  }

  return 'undetermined';
}

async function ensureAndroidChannel(): Promise<void> {
  const Notifications = getNotificationsModule();

  if (!Notifications || Platform.OS !== 'android') {
    return;
  }

  await Notifications.setNotificationChannelAsync(ANDROID_DEFAULT_CHANNEL_ID, {
    name: 'Default',
    importance: Notifications.AndroidImportance.DEFAULT,
  });
}

function configureNotificationHandler(): void {
  const Notifications = getNotificationsModule();

  if (!Notifications || isConfigured) {
    return;
  }

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: false,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });

  isConfigured = true;
}

async function requestPermission(): Promise<NotificationPermissionStatus> {
  const Notifications = getNotificationsModule();

  if (!Notifications) {
    return 'denied';
  }

  configureNotificationHandler();
  await ensureAndroidChannel();

  const current = await Notifications.getPermissionsAsync();

  if (current.status === 'granted') {
    return 'granted';
  }

  const requested = await Notifications.requestPermissionsAsync();
  return toPermissionStatus(requested.status);
}

async function hasBookmarkMilestoneBeenSent(): Promise<boolean> {
  const value = await getItem(STORAGE_KEYS.NOTIFICATION_BOOKMARK_MILESTONE_SENT);
  return value === 'true';
}

async function markBookmarkMilestoneSent(): Promise<void> {
  await setItem(STORAGE_KEYS.NOTIFICATION_BOOKMARK_MILESTONE_SENT, 'true');
}

async function scheduleReEngagementReminder(): Promise<NotificationResult> {
  const Notifications = getNotificationsModule();

  if (!Notifications) {
    return { ok: false, reason: 'unsupported_platform' };
  }

  try {
    configureNotificationHandler();
    await ensureAndroidChannel();

    const permission = await requestPermission();

    if (permission !== 'granted') {
      return { ok: false, reason: 'permission_denied' };
    }

    await Notifications.cancelScheduledNotificationAsync(NOTIFICATION_IDENTIFIERS.RE_ENGAGEMENT);

    await Notifications.scheduleNotificationAsync({
      identifier: NOTIFICATION_IDENTIFIERS.RE_ENGAGEMENT,
      content: {
        title: NOTIFICATION_COPY.RE_ENGAGEMENT.title,
        body: NOTIFICATION_COPY.RE_ENGAGEMENT.body,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: RE_ENGAGEMENT_DELAY_SECONDS,
      },
    });

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      reason: 'scheduling_failed',
      message: error instanceof Error ? error.message : undefined,
    };
  }
}

async function maybeSendBookmarkMilestoneNotification(bookmarkCount: number): Promise<NotificationResult> {
  if (bookmarkCount < BOOKMARK_MILESTONE_COUNT) {
    return { ok: true };
  }

  const Notifications = getNotificationsModule();

  if (!Notifications) {
    return { ok: false, reason: 'unsupported_platform' };
  }

  try {
    if (await hasBookmarkMilestoneBeenSent()) {
      return { ok: true };
    }

    configureNotificationHandler();
    await ensureAndroidChannel();

    const permission = await requestPermission();

    if (permission !== 'granted') {
      return { ok: false, reason: 'permission_denied' };
    }

    await Notifications.scheduleNotificationAsync({
      identifier: NOTIFICATION_IDENTIFIERS.BOOKMARK_MILESTONE,
      content: {
        title: NOTIFICATION_COPY.BOOKMARK_MILESTONE.title,
        body: NOTIFICATION_COPY.BOOKMARK_MILESTONE.body,
      },
      trigger: null,
    });

    await markBookmarkMilestoneSent();
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      reason: 'scheduling_failed',
      message: error instanceof Error ? error.message : undefined,
    };
  }
}

async function initializeOnAppOpen(): Promise<void> {
  if (!getNotificationsModule()) {
    return;
  }

  configureNotificationHandler();
  await ensureAndroidChannel();
  await requestPermission();
  await scheduleReEngagementReminder();
}

export const notificationService = {
  requestPermission,
  initializeOnAppOpen,
  scheduleReEngagementReminder,
  maybeSendBookmarkMilestoneNotification,
};
