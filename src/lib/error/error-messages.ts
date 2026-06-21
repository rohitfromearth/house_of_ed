import { isAxiosError } from 'axios';

export const ERROR_MESSAGES = {
  NETWORK: 'Unable to connect. Please check your internet connection.',
  TIMEOUT: 'The request timed out. Please try again.',
  INVALID_CREDENTIALS: 'Invalid username or password.',
  COURSE_NOT_FOUND: 'The requested course could not be found.',
  UNKNOWN: 'Something went wrong. Please try again.',
} as const;

export type ErrorMessageKey = keyof typeof ERROR_MESSAGES;

function isTimeoutError(error: unknown): boolean {
  if (isAxiosError(error)) {
    return error.code === 'ECONNABORTED';
  }

  return error instanceof Error && error.message.toLowerCase().includes('timeout');
}

function isNetworkError(error: unknown): boolean {
  if (isAxiosError(error)) {
    return !error.response || error.code === 'ERR_NETWORK';
  }

  return error instanceof TypeError && error.message === 'Network request failed';
}

export function getErrorMessage(error: unknown): string {
  if (isTimeoutError(error)) {
    return ERROR_MESSAGES.TIMEOUT;
  }

  if (isNetworkError(error)) {
    return ERROR_MESSAGES.NETWORK;
  }

  return ERROR_MESSAGES.UNKNOWN;
}

function getApiErrorMessage(data: unknown): string | undefined {
  if (typeof data !== 'object' || data === null) {
    return undefined;
  }

  if ('message' in data) {
    const message = (data as { message?: unknown }).message;
    if (typeof message === 'string') {
      return message;
    }
  }

  if ('error' in data) {
    const error = (data as { error?: unknown }).error;
    if (typeof error === 'string') {
      return error;
    }
  }

  return undefined;
}

export function getCourseErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    const apiMessage = getApiErrorMessage(error.response?.data);

    if (error.response?.status === 404) {
      return apiMessage ?? ERROR_MESSAGES.COURSE_NOT_FOUND;
    }
  }

  return getErrorMessage(error);
}

export function getAuthErrorMessage(error: unknown): string {
  if (isAxiosError(error)) {
    const apiMessage = getApiErrorMessage(error.response?.data);

    if (error.response?.status === 401) {
      return apiMessage ?? ERROR_MESSAGES.INVALID_CREDENTIALS;
    }

    if (error.response?.status === 400) {
      return apiMessage ?? ERROR_MESSAGES.INVALID_CREDENTIALS;
    }
  }

  return getErrorMessage(error);
}
