import { useAuthStore } from '@/store/auth/auth.store';
import type { AuthTokens, User } from '@/types/auth.types';

const mockUser: User = {
  id: '1',
  email: 'test@example.com',
  name: 'Test User',
  role: 'user',
  username: 'testuser',
  image: 'https://example.com/avatar.png',
};

const mockTokens: AuthTokens = {
  accessToken: 'access-token',
  refreshToken: 'refresh-token',
};

describe('useAuthStore', () => {
  beforeEach(() => {
    useAuthStore.setState({
      user: null,
      tokens: null,
      isAuthenticated: false,
      loading: false,
    });
  });

  it('setAuthenticated stores user, tokens, and authenticated state', () => {
    useAuthStore.getState().setAuthenticated(mockUser, mockTokens);

    const state = useAuthStore.getState();
    expect(state.user).toEqual(mockUser);
    expect(state.tokens).toEqual(mockTokens);
    expect(state.isAuthenticated).toBe(true);
    expect(state.loading).toBe(false);
  });

  it('restoreAuth restores session without changing semantics from setAuthenticated', () => {
    useAuthStore.getState().restoreAuth(mockUser, mockTokens);

    const state = useAuthStore.getState();
    expect(state.user).toEqual(mockUser);
    expect(state.tokens).toEqual(mockTokens);
    expect(state.isAuthenticated).toBe(true);
    expect(state.loading).toBe(false);
  });

  it('clearAuth resets store to initial unauthenticated state', () => {
    useAuthStore.getState().setAuthenticated(mockUser, mockTokens);
    useAuthStore.getState().clearAuth();

    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.tokens).toBeNull();
    expect(state.isAuthenticated).toBe(false);
    expect(state.loading).toBe(false);
  });

  it('updateTokens updates tokens without clearing user', () => {
    useAuthStore.getState().setAuthenticated(mockUser, mockTokens);

    const refreshedTokens: AuthTokens = {
      accessToken: 'new-access-token',
      refreshToken: 'new-refresh-token',
    };

    useAuthStore.getState().updateTokens(refreshedTokens);

    const state = useAuthStore.getState();
    expect(state.tokens).toEqual(refreshedTokens);
    expect(state.user).toEqual(mockUser);
    expect(state.isAuthenticated).toBe(true);
  });
});
