import type { InternalAxiosRequestConfig } from 'axios';

export const AUTH_RETRY_FLAG = '_authRetried';

export type AuthAwareAxiosRequestConfig = InternalAxiosRequestConfig & {
  [AUTH_RETRY_FLAG]?: boolean;
};

export function isAuthRetriedRequest(config: AuthAwareAxiosRequestConfig): boolean {
  return config[AUTH_RETRY_FLAG] === true;
}

export function markAuthRetriedRequest(config: AuthAwareAxiosRequestConfig): AuthAwareAxiosRequestConfig {
  config[AUTH_RETRY_FLAG] = true;
  return config;
}
