import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

import { STORAGE_KEYS } from '@/lib/storage/storage-keys';
import { useBookmarkStore } from '@/store/bookmarks/bookmark.store';

async function flushPersist(): Promise<void> {
  await new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
}

describe('useBookmarkStore', () => {
  beforeEach(async () => {
    await mockAsyncStorage.clear();
    useBookmarkStore.setState({ bookmarkedIds: [] });
  });

  it('toggleBookmark adds a bookmarked course id', () => {
    useBookmarkStore.getState().toggleBookmark('course-1');

    expect(useBookmarkStore.getState().bookmarkedIds).toEqual(['course-1']);
    expect(useBookmarkStore.getState().isBookmarked('course-1')).toBe(true);
  });

  it('toggleBookmark removes an existing bookmarked course id', () => {
    useBookmarkStore.setState({ bookmarkedIds: ['course-1'] });

    useBookmarkStore.getState().toggleBookmark('course-1');

    expect(useBookmarkStore.getState().bookmarkedIds).toEqual([]);
    expect(useBookmarkStore.getState().isBookmarked('course-1')).toBe(false);
  });

  it('does not keep duplicate bookmark ids in state', () => {
    useBookmarkStore.getState().toggleBookmark('course-1');

    const bookmarkedIds = useBookmarkStore.getState().bookmarkedIds;
    expect(bookmarkedIds.filter((id) => id === 'course-1')).toHaveLength(1);
  });

  it('persists bookmarked ids to async storage', async () => {
    useBookmarkStore.getState().toggleBookmark('course-1');
    useBookmarkStore.getState().toggleBookmark('course-2');

    await flushPersist();

    const stored = await mockAsyncStorage.getItem(STORAGE_KEYS.BOOKMARKS);
    expect(stored).not.toBeNull();

    const parsed = JSON.parse(stored ?? '{}') as {
      state: { bookmarkedIds: string[] };
    };

    expect(parsed.state.bookmarkedIds).toEqual(['course-1', 'course-2']);
  });
});
