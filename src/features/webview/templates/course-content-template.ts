export type CourseContentTemplateData = {

  title: string;

  instructorName: string;

  category: string;

  description: string;

  enrolled: boolean;

};



function escapeHtml(value: string): string {

  return value

    .replaceAll('&', '&amp;')

    .replaceAll('<', '&lt;')

    .replaceAll('>', '&gt;')

    .replaceAll('"', '&quot;')

    .replaceAll("'", '&#39;');

}



export function buildCourseContentHtml(data: CourseContentTemplateData): string {

  const title = escapeHtml(data.title);

  const instructorName = escapeHtml(data.instructorName);

  const category = escapeHtml(data.category);

  const description = escapeHtml(data.description);

  const enrollmentStatus = data.enrolled ? 'Enrolled' : 'Not enrolled';



  return `<!DOCTYPE html>

<html lang="en">

  <head>

    <meta charset="UTF-8" />

    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <title>${title}</title>

    <style>

      * { box-sizing: border-box; }

      body {

        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

        margin: 0;

        padding: 20px;

        background: #f9fafb;

        color: #111827;

        line-height: 1.5;

      }

      .card {

        background: #ffffff;

        border: 1px solid #e5e7eb;

        border-radius: 16px;

        padding: 20px;

        margin-bottom: 16px;

        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);

      }

      h1 { font-size: 24px; margin: 0 0 8px; }

      h2 {

        font-size: 18px;

        font-weight: 700;

        margin: 0 0 16px;

        color: #111827;

      }

      h3 {

        font-size: 15px;

        font-weight: 700;

        margin: 0 0 4px;

        color: #111827;

      }

      .meta { color: #6b7280; font-size: 14px; margin-bottom: 8px; }

      .badge {

        display: inline-block;

        background: #eff6ff;

        color: #1d4ed8;

        padding: 4px 10px;

        border-radius: 999px;

        font-size: 12px;

        font-weight: 600;

        text-transform: capitalize;

      }

      .status {

        display: inline-block;

        margin-left: 8px;

        background: #ecfdf5;

        color: #047857;

        padding: 4px 10px;

        border-radius: 999px;

        font-size: 12px;

        font-weight: 600;

      }

      .status.pending {

        background: #f3f4f6;

        color: #4b5563;

      }

      p { margin: 12px 0 0; color: #374151; }

      .status-list {

        display: flex;

        flex-direction: column;

        gap: 16px;

      }

      .status-item {

        display: flex;

        align-items: flex-start;

        gap: 12px;

      }

      .status-icon {

        flex-shrink: 0;

        width: 24px;

        height: 24px;

        border-radius: 999px;

        background: #ecfdf5;

        color: #047857;

        font-size: 13px;

        font-weight: 700;

        display: flex;

        align-items: center;

        justify-content: center;

      }

      .status-icon.pending {

        background: #f3f4f6;

        color: #6b7280;

      }

      .status-content {

        flex: 1;

        min-width: 0;

      }

      .status-label {

        font-size: 13px;

        font-weight: 600;

        color: #6b7280;

        margin: 0 0 2px;

      }

      .status-value {

        font-size: 16px;

        font-weight: 700;

        color: #111827;

        margin: 0;

      }

      .success-card {

        display: none;

        border-color: #bbf7d0;

        background: #f0fdf4;

      }

      .success-card.visible {

        display: block;

      }

      .success-card .success-icon {

        color: #047857;

        font-size: 18px;

        font-weight: 700;

        margin-bottom: 8px;

      }

      .success-card p {

        margin: 0;

        color: #166534;

        font-size: 14px;

      }

      .bookmark-success-card {

        border-color: #fde68a;

        background: #fffbeb;

      }

      .bookmark-success-card .success-icon {

        color: #b45309;

      }

      .bookmark-success-card p {

        color: #92400e;

      }

      .integration-list {

        display: flex;

        flex-direction: column;

        gap: 12px;

      }

      .integration-row {

        display: flex;

        align-items: center;

        justify-content: space-between;

        gap: 12px;

      }

      .integration-label {

        font-size: 14px;

        font-weight: 600;

        color: #374151;

      }

      .integration-badge {

        display: inline-block;

        background: #eff6ff;

        color: #1d4ed8;

        padding: 4px 12px;

        border-radius: 999px;

        font-size: 12px;

        font-weight: 600;

      }

      .integration-badge.waiting {

        background: #f3f4f6;

        color: #6b7280;

      }

      .integration-event {

        margin-top: 4px;

        font-size: 14px;

        font-weight: 700;

        color: #111827;

      }

      .actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 16px; }

      button {

        border: none;

        border-radius: 10px;

        padding: 12px 16px;

        font-size: 14px;

        font-weight: 600;

        cursor: pointer;

      }

      .primary { background: #2563eb; color: #ffffff; }

      .secondary { background: #fef3c7; color: #92400e; }

    </style>

  </head>

  <body>

    <div class="card">

      <h1>${title}</h1>

      <div class="meta">Instructor: ${instructorName}</div>

      <div>

        <span class="badge">${category}</span>

        <span id="enrollment-status" class="status ${data.enrolled ? '' : 'pending'}">${enrollmentStatus}</span>

      </div>

      <p>${description}</p>

    </div>



    <div class="card">

      <h2>Course Status</h2>

      <div class="status-list">

        <div class="status-item">

          <div id="enrollment-icon" class="status-icon ${data.enrolled ? '' : 'pending'}">✓</div>

          <div class="status-content">

            <p class="status-label">Enrollment Status</p>

            <p id="context-enrollment" class="status-value">${enrollmentStatus}</p>

          </div>

        </div>

        <div class="status-item">

          <div id="bookmark-icon" class="status-icon pending">✓</div>

          <div class="status-content">

            <p class="status-label">Bookmark Status</p>

            <p id="context-bookmark" class="status-value">Not Bookmarked</p>

          </div>

        </div>

      </div>

    </div>



    <div id="lesson-success-card" class="card success-card">

      <div class="success-icon">✓ Lesson Completed</div>

      <p>Great work! Your progress has been recorded.</p>

    </div>



    <div id="bookmark-success-card" class="card success-card bookmark-success-card">

      <div class="success-icon">★ Bookmark Added</div>

      <p>This course has been added to your bookmarks.</p>

    </div>



    <div class="card">

      <h2>Integration Status</h2>

      <div class="integration-list">

        <div class="integration-row">

          <span class="integration-label">Native Sync</span>

          <span id="native-sync-status" class="integration-badge waiting">Connecting</span>

        </div>

        <div class="integration-row">

          <span class="integration-label">Web Messaging</span>

          <span class="integration-badge">Active</span>

        </div>

        <div>

          <p class="status-label">Last Event</p>

          <p id="last-event" class="integration-event">Waiting for interaction</p>

        </div>

      </div>

    </div>



    <div class="card">

      <h2>Lesson Actions</h2>

      <div class="actions">

        <button class="primary" onclick="completeLesson()">Complete Lesson</button>

        <button class="secondary" onclick="requestBookmark()">Request Bookmark</button>

      </div>

    </div>



    <script>

      function postToNative(payload) {

        if (window.ReactNativeWebView && window.ReactNativeWebView.postMessage) {

          window.ReactNativeWebView.postMessage(JSON.stringify(payload));

        }

      }



      function setLastEvent(eventName) {

        var lastEventNode = document.getElementById('last-event');

        if (lastEventNode) {

          lastEventNode.textContent = eventName;

        }

      }



      function completeLesson() {

        postToNative({ type: 'LESSON_COMPLETED' });

        setLastEvent('LESSON_COMPLETED');



        var lessonSuccessCard = document.getElementById('lesson-success-card');

        if (lessonSuccessCard) {

          lessonSuccessCard.classList.add('visible');

        }

      }



      function requestBookmark() {

        postToNative({ type: 'BOOKMARK_REQUEST' });

        setLastEvent('BOOKMARK_REQUEST');



        var bookmarkSuccessCard = document.getElementById('bookmark-success-card');

        if (bookmarkSuccessCard && window.COURSE_CONTEXT && !window.COURSE_CONTEXT.bookmarked) {

          bookmarkSuccessCard.classList.add('visible');

        }

      }



      function renderNativeContext() {

        var statusNode = document.getElementById('enrollment-status');

        var enrollmentNode = document.getElementById('context-enrollment');

        var bookmarkNode = document.getElementById('context-bookmark');

        var enrollmentIcon = document.getElementById('enrollment-icon');

        var bookmarkIcon = document.getElementById('bookmark-icon');

        var nativeSyncStatus = document.getElementById('native-sync-status');

        var bookmarkSuccessCard = document.getElementById('bookmark-success-card');



        if (!window.COURSE_CONTEXT) {

          return;

        }



        if (nativeSyncStatus) {

          nativeSyncStatus.textContent = 'Connected';

          nativeSyncStatus.className = 'integration-badge';

        }



        if (enrollmentNode) {

          enrollmentNode.textContent = window.COURSE_CONTEXT.enrolled ? 'Enrolled' : 'Not enrolled';

        }



        if (bookmarkNode) {

          bookmarkNode.textContent = window.COURSE_CONTEXT.bookmarked

            ? 'Bookmarked'

            : 'Not Bookmarked';

        }



        if (enrollmentIcon) {

          var enrolled = Boolean(window.COURSE_CONTEXT.enrolled);

          enrollmentIcon.className = enrolled ? 'status-icon' : 'status-icon pending';

        }



        if (bookmarkIcon) {

          var bookmarked = Boolean(window.COURSE_CONTEXT.bookmarked);

          bookmarkIcon.className = bookmarked ? 'status-icon' : 'status-icon pending';

        }



        if (statusNode) {

          var enrolled = Boolean(window.COURSE_CONTEXT.enrolled);

          statusNode.textContent = enrolled ? 'Enrolled' : 'Not enrolled';

          statusNode.className = enrolled ? 'status' : 'status pending';

        }



        if (bookmarkSuccessCard) {

          if (window.COURSE_CONTEXT.bookmarked) {

            bookmarkSuccessCard.classList.add('visible');

          } else {

            bookmarkSuccessCard.classList.remove('visible');

          }

        }

      }



      document.addEventListener('courseContextReady', renderNativeContext);

      renderNativeContext();

    </script>

  </body>

</html>`;

}

