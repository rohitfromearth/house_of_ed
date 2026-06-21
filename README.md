# Mini LMS

A mobile learning management app built with Expo and React Native. The project demonstrates production-oriented patterns—layered architecture, typed API boundaries, local persistence, and testable business logic—using public APIs as a stand-in for a real LMS backend.

## Project Overview

### Purpose

Mini LMS is an assignment-focused mobile application that lets learners browse courses, bookmark favorites, enroll locally, view course details, and interact with embedded lesson content via WebView messaging.

### Assignment Goals

- Build a full-stack *mobile* experience with clear separation of concerns
- Integrate third-party APIs (DummyJSON, randomuser.me) behind a domain layer
- Implement authentication, offline awareness, local notifications, and bidirectional WebView communication
- Deliver maintainable, testable code with TypeScript strictness and feature-based organization

### Major Features

- JWT authentication with session restore and token refresh
- Searchable course catalog with pull-to-refresh
- Course detail view with enrollment and bookmarks
- Persisted bookmarks and enrollments
- Profile with live stats and local avatar override
- Local HTML WebView with native ↔ web messaging
- Bookmark milestone and re-engagement notifications
- Global offline banner

---

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | **Expo SDK 56** |
| Language | **TypeScript** (strict) |
| Navigation | **Expo Router** (file-based) |
| Styling | **NativeWind** v4 (Tailwind CSS) |
| Client state | **Zustand** (+ persist middleware) |
| Server state | **TanStack React Query** v5 |
| Secure storage | **expo-secure-store** (tokens, user session) |
| Local storage | **@react-native-async-storage/async-storage** (bookmarks, enrollments, avatar) |
| Embedded content | **react-native-webview** (local HTML only) |
| Notifications | **expo-notifications** (local scheduling) |
| Lists | **@legendapp/list** (course catalog) |
| HTTP | Axios |
| Forms / validation | react-hook-form, Zod |
| Testing | Jest, jest-expo, React Native Testing Library |

---

## Architecture

```
UI (screens & components)
        ↓
Feature Hooks
        ↓
Stores / React Query
        ↓
Repositories
        ↓
API Clients
```

### Layer Responsibilities

| Layer | Role |
|-------|------|
| **UI** | Screens and presentational components; no direct API calls |
| **Feature Hooks** | Compose stores, React Query, and navigation for screens |
| **Stores** | Synchronous client state (auth session, bookmarks, enrollments) |
| **React Query** | Async server state (courses, course detail) with caching |
| **Repositories** | Fetch raw API data, map to domain models, throw domain errors |
| **API Clients** | Axios instances, interceptors, auth headers |

### State Ownership

| Concern | Owner |
|---------|--------|
| **Server state** (courses, course detail) | **React Query** — fetch, cache, invalidate, refetch |
| **Client state** (auth, bookmarks, enrollments, avatar URI) | **Zustand** — in-memory with selective AsyncStorage / SecureStore persistence |
| **Session tokens** | **SecureStore** via `auth.service` |

Auth tokens use a global **401 interceptor** that refreshes once, retries the original request, and logs out on failure.

---

## Features

### Authentication

Login and registration against DummyJSON. Sessions persist in SecureStore; bootstrap restores auth on launch. Protected routes gate tabs and course screens.

**Test credentials:** `emilys` / `emilyspass`

### Profile

Displays user info from the auth store. Stats reflect bookmark and enrollment counts. Avatar can be updated from the gallery and overrides the API image locally.

### Course Catalog

Home tab lists courses with debounced search, skeleton loading, error retry, pull-to-refresh, and bookmark toggles. Rendered with **LegendList** for performance.

### Course Details

Dynamic route `/course/[id]` shows thumbnail, metadata, description, bookmark, and enroll actions.

### Bookmarks

Dedicated tab loads bookmarked courses via parallel React Query requests. Empty, loading, and error states included.

### WebView

Local HTML lesson content with injected native context (`courseId`, `enrolled`, `bookmarked`). Web posts `LESSON_COMPLETED` and `BOOKMARK_REQUEST` messages back to React Native.

### Notifications

- Bookmark milestone at 5+ bookmarks (one-time)
- Re-engagement reminder scheduled 24 hours after each app open

### Offline Support

Global `OfflineBanner` driven by `expo-network`; shown whenever `isConnected === false`.

---

## Project Structure

```
src/
├── app/                          # Expo Router screens
│   ├── (auth)/                   # Login, register
│   ├── (tabs)/                   # Home, bookmarks, webview, profile
│   ├── course/[id].tsx           # Course detail
│   ├── _layout.tsx               # Root stack + auth guard
│   └── index.tsx                 # Auth redirect
├── components/                   # Shared UI (loading, offline banner)
├── constants/                    # API contract documentation
├── features/
│   ├── auth/                     # Auth forms, hooks, validation
│   ├── bookmarks/                # Bookmarked courses UI
│   ├── courses/                  # Catalog, detail components, hooks, mappers
│   ├── notifications/            # Bookmark notification hook
│   ├── profile/                  # Profile UI and hook
│   └── webview/                  # WebView, messaging, HTML template
├── hooks/                        # App-level hooks (auth bootstrap, network)
├── lib/
│   ├── api/                      # Clients, interceptors, DTOs, endpoints
│   ├── error/                    # Shared error messages
│   ├── query/                    # Query client and keys
│   └── storage/                  # SecureStore and AsyncStorage helpers
├── providers/                    # AppProvider (React Query, notifications, banner)
├── repositories/                 # Auth and course data access
├── services/                     # Auth, network, notifications, profile avatar
├── store/                        # Zustand stores (auth, bookmarks, enrollment)
└── types/                        # Shared domain types
```

---

## Setup

### Prerequisites

- Node.js 18+
- npm
- Expo Go or a development build (iOS / Android)

### Installation

```bash
git clone <repository-url>
cd house_of_ed
npm install
```

### Environment Variables

Copy the example env file and adjust if needed:

```bash
cp .env.example .env
```

| Variable | Description | Default |
|----------|-------------|---------|
| `EXPO_PUBLIC_API_BASE_URL` | DummyJSON base URL | `https://dummyjson.com` |

### Run Commands

```bash
npm start          # Start Expo dev server
npm run android    # Open on Android
npm run ios        # Open on iOS
npm run web        # Open in browser
npm run lint       # ESLint
npm run format     # Prettier
```

---

## Testing

### Commands

```bash
npm test              # Run unit tests
npm run test:coverage # Run tests with coverage report
```

### Coverage Summary

Tests focus on business-critical logic (not UI components):

| Module | Coverage |
|--------|----------|
| Auth store | 100% |
| Bookmark store | 100% |
| Enrollment store | 100% |
| Course mapper | 100% |
| Auth service | ~74% |
| **Overall (targeted)** | **~81% statements** |

Suites cover store actions, course mapping, auth service flows (mocked repository), and WebView message parsing.

---

## Architectural Decisions

### Repository Pattern

Repositories hide API response shapes from the rest of the app. UI and hooks consume domain models (`Course`, `User`) only. Mapping and error translation live in one place.

### Feature-Based Architecture

Code is grouped by capability (`features/auth`, `features/courses`, etc.) rather than by file type. Screens stay thin; logic lives in hooks, services, and stores co-located with the feature.

### React Query for Server State

Courses are fetched remotely and cached. Search, refresh, and detail views share query keys. This avoids duplicating loading/error/cache logic in components.

### Zustand for Client State

Bookmarks, enrollments, and auth session flags are client-owned. Zustand is lightweight, works well with persist middleware, and keeps selectors simple.

### SecureStore for Credentials

Access and refresh tokens plus serialized user data are stored in **expo-secure-store**, not AsyncStorage, to reduce exposure on rooted/jailbroken devices.

---

## Known Limitations

| Limitation | Detail |
|------------|--------|
| **DummyJSON constraints** | Products stand in for courses; registration does not create real login accounts |
| **Instructor N+1 requests** | Each course fetch resolves a separate randomuser.me call |
| **Local avatar persistence** | Profile photos are stored on-device only; not uploaded to an API |
| **No E2E tests** | Coverage is unit/integration level; no Detox or device automation |
| **Notifications** | Local only; require a physical device for reliable testing |
| **WebView** | Local HTML only; no external URLs loaded |

---

## Future Improvements

- Batch instructor resolution or cache by product ID
- Upload profile avatars to a real backend
- E2E tests with Detox or Maestro
- Push notifications via Expo Push Service
- Course progress tracking (replace placeholder stat)
- Pagination / infinite scroll on the catalog
- Unenroll and bookmark sync with a backend
- Axios request deduplication during token refresh under heavy load

---

## Live Deployment

APK Download:
https://expo.dev/accounts/rohitfromearth/projects/house_of_ed/builds/38c324b7-0b6e-4a60-9942-27029302ef27

Expo Project:
https://expo.dev/accounts/rohitfromearth/projects/house_of_ed

Build Type:
Android APK (Preview Build)

Deployment Platform:
Expo EAS Build

---

## License

See [LICENSE](LICENSE) for details.
