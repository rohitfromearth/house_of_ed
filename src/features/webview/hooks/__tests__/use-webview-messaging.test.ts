import {
  buildInjectedContextScript,
  parseWebViewMessage,
} from '@/features/webview/hooks/use-webview-messaging';

describe('parseWebViewMessage', () => {
  it('parses LESSON_COMPLETED messages', () => {
    const result = parseWebViewMessage(JSON.stringify({ type: 'LESSON_COMPLETED' }));

    expect(result).toEqual({
      ok: true,
      message: { type: 'LESSON_COMPLETED' },
    });
  });

  it('parses BOOKMARK_REQUEST messages', () => {
    const result = parseWebViewMessage(JSON.stringify({ type: 'BOOKMARK_REQUEST' }));

    expect(result).toEqual({
      ok: true,
      message: { type: 'BOOKMARK_REQUEST' },
    });
  });

  it('rejects invalid JSON payloads', () => {
    const result = parseWebViewMessage('not-json');

    expect(result).toEqual({
      ok: false,
      error: 'Invalid message format from WebView.',
    });
  });

  it('rejects unknown message types', () => {
    const result = parseWebViewMessage(JSON.stringify({ type: 'UNKNOWN_EVENT' }));

    expect(result).toEqual({
      ok: false,
      error: 'Invalid message format from WebView.',
    });
  });

  it('rejects payloads missing required fields', () => {
    const result = parseWebViewMessage(JSON.stringify({}));

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error).toBe('Invalid message format from WebView.');
    }
  });
});

describe('buildInjectedContextScript', () => {
  it('injects serialized native context into the webview', () => {
    const script = buildInjectedContextScript({
      courseId: '1',
      enrolled: true,
      bookmarked: false,
    });

    expect(script).toContain('window.COURSE_CONTEXT = {"courseId":"1","enrolled":true,"bookmarked":false}');
    expect(script).toContain("document.dispatchEvent(new CustomEvent('courseContextReady'))");
  });
});
