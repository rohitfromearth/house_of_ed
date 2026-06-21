import { useCallback, useMemo, useState } from 'react';
import { z } from 'zod';
import type { WebViewMessageEvent } from 'react-native-webview';

import { useBookmarkStore } from '@/store/bookmarks/bookmark.store';
import { useEnrollmentStore } from '@/store/enrollment/enrollment.store';

export const nativeToWebContextSchema = z.object({
  courseId: z.string(),
  enrolled: z.boolean(),
  bookmarked: z.boolean(),
});

export type NativeToWebContext = z.infer<typeof nativeToWebContextSchema>;

export const webToNativeMessageSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('LESSON_COMPLETED') }),
  z.object({ type: z.literal('BOOKMARK_REQUEST') }),
]);

export type WebToNativeMessage = z.infer<typeof webToNativeMessageSchema>;

type WebViewMessageHandlerResult =
  | { ok: true; message: WebToNativeMessage }
  | { ok: false; error: string };

export function parseWebViewMessage(raw: string): WebViewMessageHandlerResult {
  try {
    const parsed: unknown = JSON.parse(raw);
    const message = webToNativeMessageSchema.parse(parsed);
    return { ok: true, message };
  } catch {
    return { ok: false, error: 'Invalid message format from WebView.' };
  }
}

export function buildInjectedContextScript(context: NativeToWebContext): string {
  const serializedContext = JSON.stringify(context);

  return `
    (function() {
      window.COURSE_CONTEXT = ${serializedContext};
      document.dispatchEvent(new CustomEvent('courseContextReady'));
    })();
    true;
  `;
}

export function useWebViewMessaging(courseId: string) {
  const isEnrolled = useEnrollmentStore((state) => state.enrolledCourseIds.includes(courseId));
  const isBookmarked = useBookmarkStore((state) => state.bookmarkedIds.includes(courseId));
  const toggleBookmark = useBookmarkStore((state) => state.toggleBookmark);

  const [lessonCompleted, setLessonCompleted] = useState(false);
  const [messageError, setMessageError] = useState<string | null>(null);

  const nativeContext = useMemo<NativeToWebContext>(
    () => ({
      courseId,
      enrolled: isEnrolled,
      bookmarked: isBookmarked,
    }),
    [courseId, isEnrolled, isBookmarked],
  );

  const injectedJavaScript = useMemo(
    () => buildInjectedContextScript(nativeContext),
    [nativeContext],
  );

  const handleMessage = useCallback(
    (event: WebViewMessageEvent) => {
      const result = parseWebViewMessage(event.nativeEvent.data);

      if (!result.ok) {
        setMessageError(result.error);
        return;
      }

      setMessageError(null);

      if (result.message.type === 'LESSON_COMPLETED') {
        setLessonCompleted(true);
        return;
      }

      if (result.message.type === 'BOOKMARK_REQUEST') {
        toggleBookmark(courseId);
      }
    },
    [courseId, toggleBookmark],
  );

  return {
    nativeContext,
    injectedJavaScript,
    handleMessage,
    lessonCompleted,
    messageError,
  };
}
