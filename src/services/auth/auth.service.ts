import type { LoginRequest, RegisterRequest } from '@/lib/api/types';
import { mapApiUser } from '@/lib/api/types';
import { getItem, removeItem, setItem } from '@/lib/storage/secure-storage';
import { STORAGE_KEYS } from '@/lib/storage/storage-keys';
import { authRepository } from '@/repositories/auth/auth.repository';
import { useAuthStore } from '@/store/auth/auth.store';
import type { AuthTokens, User } from '@/types/auth.types';

async function persistTokens(tokens: AuthTokens): Promise<void> {
  await setItem(STORAGE_KEYS.ACCESS_TOKEN, tokens.accessToken);

  if (tokens.refreshToken) {
    await setItem(STORAGE_KEYS.REFRESH_TOKEN, tokens.refreshToken);
  } else {
    await removeItem(STORAGE_KEYS.REFRESH_TOKEN);
  }
}

async function persistUser(user: User): Promise<void> {
  await setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

async function clearPersistedSession(): Promise<void> {
  await Promise.all([
    removeItem(STORAGE_KEYS.ACCESS_TOKEN),
    removeItem(STORAGE_KEYS.REFRESH_TOKEN),
    removeItem(STORAGE_KEYS.USER),
  ]);
}

async function readPersistedTokens(): Promise<AuthTokens | null> {
  const accessToken = await getItem(STORAGE_KEYS.ACCESS_TOKEN);

  if (!accessToken) {
    return null;
  }

  const refreshToken = await getItem(STORAGE_KEYS.REFRESH_TOKEN);

  return refreshToken ? { accessToken, refreshToken } : { accessToken };
}

async function loadAuthenticatedUser(tokens: AuthTokens): Promise<User> {
  try {
    const profile = await authRepository.getCurrentUser();
    return mapApiUser(profile);
  } catch {
    if (!tokens.refreshToken) {
      throw new Error('Unable to restore session');
    }

    const refreshed = await authRepository.refreshToken({
      refreshToken: tokens.refreshToken,
    });

    await persistTokens(refreshed.tokens);

    const profile = await authRepository.getCurrentUser();
    return mapApiUser(profile);
  }
}

export const authService = {
  async login(credentials: LoginRequest): Promise<void> {
    const { setLoading, setAuthenticated } = useAuthStore.getState();

    setLoading(true);

    try {
      const session = await authRepository.login(credentials);
      await persistTokens(session.tokens);
      await persistUser(session.user);
      setAuthenticated(session.user, session.tokens);
    } finally {
      setLoading(false);
    }
  },

  async register(credentials: RegisterRequest): Promise<User> {
    const { setLoading } = useAuthStore.getState();

    setLoading(true);

    try {
      const registeredUser = await authRepository.register(credentials);
      return mapApiUser(registeredUser);
    } finally {
      setLoading(false);
    }
  },

  async logout(): Promise<void> {
    const { setLoading, clearAuth } = useAuthStore.getState();

    setLoading(true);

    try {
      await authRepository.logout();
      await clearPersistedSession();
      clearAuth();
    } finally {
      setLoading(false);
    }
  },

  async refreshSession(): Promise<AuthTokens | null> {
    const tokens = await readPersistedTokens();

    if (!tokens?.refreshToken) {
      return null;
    }

    const refreshed = await authRepository.refreshToken({
      refreshToken: tokens.refreshToken,
    });

    await persistTokens(refreshed.tokens);
    return refreshed.tokens;
  },

  async restoreSession(): Promise<void> {
    const { setLoading, restoreAuth, clearAuth } = useAuthStore.getState();

    setLoading(true);

    try {
      const tokens = await readPersistedTokens();

      if (!tokens) {
        clearAuth();
        return;
      }

      const user = await loadAuthenticatedUser(tokens);
      const latestTokens = (await readPersistedTokens()) ?? tokens;

      await persistUser(user);
      restoreAuth(user, latestTokens);
    } catch {
      await clearPersistedSession();
      clearAuth();
    } finally {
      setLoading(false);
    }
  },
};
