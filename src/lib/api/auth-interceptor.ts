import axios, { type AxiosError, type AxiosInstance } from 'axios';
import { isAxiosError } from 'axios';

import { API_BASE_URLS } from '@/constants/api-contract';
import { formatAuthHeader } from '@/lib/api/auth-header';
import type { FreeApiRefreshData, FreeApiResponse } from '@/lib/api/types';
import {
  isAuthRetriedRequest,
  markAuthRetriedRequest,
  type AuthAwareAxiosRequestConfig,
} from '@/lib/api/axios.types';
import { AUTH_API_PATHS } from '@/lib/api/endpoints';
import { getItem, setItem } from '@/lib/storage/secure-storage';
import { STORAGE_KEYS } from '@/lib/storage/storage-keys';
import { useAuthStore } from '@/store/auth/auth.store';
import type { AuthTokens } from '@/types/auth.types';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? API_BASE_URLS.FREEAPI;
const API_TIMEOUT_MS = 30_000;

type RefreshQueueEntry = {
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
};

type FreeApiErrorBody = {
  success: false;
  message: string;
};

let isRefreshing = false;
let refreshQueue: RefreshQueueEntry[] = [];

function isAuthBypassPath(url: string | undefined): boolean {
  if (!url) {
    return false;
  }

  return (
    url.includes(AUTH_API_PATHS.LOGIN) ||
    url.includes(AUTH_API_PATHS.REGISTER) ||
    url.includes(AUTH_API_PATHS.REFRESH) ||
    url.includes(AUTH_API_PATHS.LOGOUT)
  );
}

function flushRefreshQueue(error: unknown, token: string | null): void {
  refreshQueue.forEach((entry) => {
    if (token) {
      entry.resolve(token);
      return;
    }

    entry.reject(error);
  });

  refreshQueue = [];
}

async function persistRefreshedTokens(tokens: AuthTokens): Promise<void> {
  await setItem(STORAGE_KEYS.ACCESS_TOKEN, tokens.accessToken);

  if (tokens.refreshToken) {
    await setItem(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
  }
}

async function readRefreshToken(): Promise<string | null> {
  return getItem(STORAGE_KEYS.REFRESH_TOKEN);
}

function parseRefreshResponse(
  body: FreeApiResponse<FreeApiRefreshData> | FreeApiErrorBody,
  fallbackRefreshToken: string,
): AuthTokens {
  if (!body.success) {
    throw new Error(body.message);
  }

  return {
    accessToken: body.data.accessToken,
    refreshToken: body.data.refreshToken ?? fallbackRefreshToken,
  };
}

async function refreshAccessToken(): Promise<string> {
  const refreshToken = await readRefreshToken();

  if (!refreshToken) {
    throw new Error('Missing refresh token');
  }

  const { data } = await axios.post<FreeApiResponse<FreeApiRefreshData> | FreeApiErrorBody>(
    `${API_BASE_URL}${AUTH_API_PATHS.REFRESH}`,
    { refreshToken },
    {
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: API_TIMEOUT_MS,
    },
  );

  const tokens = parseRefreshResponse(data, refreshToken);

  await persistRefreshedTokens(tokens);

  const { user, updateTokens } = useAuthStore.getState();
  updateTokens(tokens);

  if (user) {
    await setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }

  return tokens.accessToken;
}

async function forceLogout(): Promise<void> {
  const { authService } = await import('@/services/auth/auth.service');
  await authService.logout();
}

async function handleUnauthorized(
  client: AxiosInstance,
  error: AxiosError,
): Promise<unknown> {
  const originalRequest = error.config as AuthAwareAxiosRequestConfig | undefined;

  if (!originalRequest || isAuthRetriedRequest(originalRequest) || isAuthBypassPath(originalRequest.url)) {
    return Promise.reject(error);
  }

  if (isRefreshing) {
    return new Promise((resolve, reject) => {
      refreshQueue.push({
        resolve: (token: string) => {
          markAuthRetriedRequest(originalRequest);
          originalRequest.headers.Authorization = formatAuthHeader(token);
          resolve(client(originalRequest));
        },
        reject,
      });
    });
  }

  isRefreshing = true;
  markAuthRetriedRequest(originalRequest);

  try {
    const accessToken = await refreshAccessToken();
    flushRefreshQueue(null, accessToken);
    originalRequest.headers.Authorization = formatAuthHeader(accessToken);
    return client(originalRequest);
  } catch (refreshError) {
    flushRefreshQueue(refreshError, null);
    await forceLogout();
    return Promise.reject(refreshError);
  } finally {
    isRefreshing = false;
  }
}

export function setupAuthInterceptor(client: AxiosInstance): void {
  client.interceptors.response.use(
    (response) => response,
    async (error: unknown) => {
      if (!isAxiosError(error) || error.response?.status !== 401) {
        return Promise.reject(error);
      }

      return handleUnauthorized(client, error);
    },
  );
}

export function resetAuthInterceptorState(): void {
  isRefreshing = false;
  refreshQueue = [];
}
