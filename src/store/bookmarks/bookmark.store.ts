import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { AsyncStorage } from '@/lib/storage/async-storage';
import { STORAGE_KEYS } from '@/lib/storage/storage-keys';

type BookmarkState = {
  bookmarkedIds: string[];
};

type BookmarkActions = {
  toggleBookmark: (id: string) => void;
  isBookmarked: (id: string) => boolean;
};

type BookmarkStore = BookmarkState & BookmarkActions;

export const useBookmarkStore = create<BookmarkStore>()(
  persist(
    (set, get) => ({
      bookmarkedIds: [],
      toggleBookmark: (id) =>
        set((state) => ({
          bookmarkedIds: state.bookmarkedIds.includes(id)
            ? state.bookmarkedIds.filter((bookmarkedId) => bookmarkedId !== id)
            : [...state.bookmarkedIds, id],
        })),
      isBookmarked: (id) => get().bookmarkedIds.includes(id),
    }),
    {
      name: STORAGE_KEYS.BOOKMARKS,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ bookmarkedIds: state.bookmarkedIds }),
    },
  ),
);
