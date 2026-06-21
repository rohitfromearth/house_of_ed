import { useEffect } from 'react';

import { notificationService } from '@/services/notifications/notification.service';
import { useBookmarkStore } from '@/store/bookmarks/bookmark.store';

export function useBookmarkNotifications() {
  const bookmarkCount = useBookmarkStore((state) => state.bookmarkedIds.length);

  useEffect(() => {
    void notificationService.initializeOnAppOpen();
  }, []);

  useEffect(() => {
    void notificationService.maybeSendBookmarkMilestoneNotification(bookmarkCount);
  }, [bookmarkCount]);
}
