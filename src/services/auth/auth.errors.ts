import { getAuthErrorMessage } from '@/lib/error/error-messages';

export class AuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AuthError';
  }
}

export function toAuthError(error: unknown): AuthError {
  if (error instanceof AuthError) {
    return error;
  }

  return new AuthError(getAuthErrorMessage(error));
}
