import { AuthError } from '@/services/auth/auth.errors';
import { authService } from '@/services/auth/auth.service';
import * as secureStorage from '@/lib/storage/secure-storage';
import { STORAGE_KEYS } from '@/lib/storage/storage-keys';
import { authRepository } from '@/repositories/auth/auth.repository';
import { useAuthStore } from '@/store/auth/auth.store';
import type { User } from '@/types/auth.types';

jest.mock('@/repositories/auth/auth.repository', () => ({
  authRepository: {
    login: jest.fn(),
    logout: jest.fn(),
    register: jest.fn(),
    refreshToken: jest.fn(),
    getCurrentUser: jest.fn(),
  },
}));

jest.mock('@/lib/storage/secure-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
}));

const mockUser: User = {
  id: '1',
  email: 'test@example.com',
  name: 'Test User',
  role: 'user',
  username: 'testuser',
};

const mockTokens = {
  accessToken: 'access-token',
  refreshToken: 'refresh-token',
};

const mockedRepository = authRepository as jest.Mocked<typeof authRepository>;
const mockedSecureStorage = secureStorage as jest.Mocked<typeof secureStorage>;

describe('authService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    useAuthStore.setState({
      user: null,
      tokens: null,
      isAuthenticated: false,
      loading: false,
    });
  });

  describe('login', () => {
    it('persists session and updates auth store on success', async () => {
      mockedRepository.login.mockResolvedValue({
        user: mockUser,
        tokens: mockTokens,
      });

      await authService.login({ username: 'testuser', password: 'password' });

      expect(mockedRepository.login).toHaveBeenCalledWith({
        username: 'testuser',
        password: 'password',
      });
      expect(mockedSecureStorage.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.ACCESS_TOKEN,
        mockTokens.accessToken,
      );
      expect(mockedSecureStorage.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.REFRESH_TOKEN,
        mockTokens.refreshToken,
      );
      expect(mockedSecureStorage.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.USER,
        JSON.stringify(mockUser),
      );

      const state = useAuthStore.getState();
      expect(state.user).toEqual(mockUser);
      expect(state.tokens).toEqual(mockTokens);
      expect(state.isAuthenticated).toBe(true);
      expect(state.loading).toBe(false);
    });

    it('propagates repository errors and leaves store unauthenticated', async () => {
      mockedRepository.login.mockRejectedValue(new AuthError('Invalid username or password.'));

      await expect(
        authService.login({ username: 'bad', password: 'wrong' }),
      ).rejects.toThrow('Invalid username or password.');

      const state = useAuthStore.getState();
      expect(state.isAuthenticated).toBe(false);
      expect(state.user).toBeNull();
      expect(state.loading).toBe(false);
    });
  });

  describe('logout', () => {
    it('clears persisted session and auth store', async () => {
      useAuthStore.getState().setAuthenticated(mockUser, mockTokens);
      mockedRepository.logout.mockResolvedValue(undefined);

      await authService.logout();

      expect(mockedRepository.logout).toHaveBeenCalled();
      expect(mockedSecureStorage.removeItem).toHaveBeenCalledWith(STORAGE_KEYS.ACCESS_TOKEN);
      expect(mockedSecureStorage.removeItem).toHaveBeenCalledWith(STORAGE_KEYS.REFRESH_TOKEN);
      expect(mockedSecureStorage.removeItem).toHaveBeenCalledWith(STORAGE_KEYS.USER);

      const state = useAuthStore.getState();
      expect(state.isAuthenticated).toBe(false);
      expect(state.user).toBeNull();
      expect(state.tokens).toBeNull();
      expect(state.loading).toBe(false);
    });
  });

  describe('register', () => {
    it('returns mapped user from repository', async () => {
      mockedRepository.register.mockResolvedValue({
        _id: '1',
        email: 'test@example.com',
        username: 'testuser',
        role: 'user',
      });

      const user = await authService.register({
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        password: 'password',
        username: 'testuser',
      });

      expect(user).toEqual({
        id: '1',
        email: 'test@example.com',
        name: 'testuser',
        role: 'user',
        username: 'testuser',
        image: undefined,
      });
      expect(useAuthStore.getState().loading).toBe(false);
    });
  });

  describe('refreshSession', () => {
    it('returns null when refresh token is missing', async () => {
      mockedSecureStorage.getItem.mockImplementation(async (key) => {
        if (key === STORAGE_KEYS.ACCESS_TOKEN) {
          return 'access-token';
        }

        return null;
      });

      const result = await authService.refreshSession();

      expect(result).toBeNull();
    });

    it('persists refreshed tokens when refresh succeeds', async () => {
      mockedSecureStorage.getItem.mockImplementation(async (key) => {
        if (key === STORAGE_KEYS.ACCESS_TOKEN) {
          return 'old-access-token';
        }

        if (key === STORAGE_KEYS.REFRESH_TOKEN) {
          return 'refresh-token';
        }

        return null;
      });

      mockedRepository.refreshToken.mockResolvedValue({
        tokens: {
          accessToken: 'new-access-token',
          refreshToken: 'new-refresh-token',
        },
      });

      const result = await authService.refreshSession();

      expect(result).toEqual({
        accessToken: 'new-access-token',
        refreshToken: 'new-refresh-token',
      });
      expect(mockedSecureStorage.setItem).toHaveBeenCalledWith(
        STORAGE_KEYS.ACCESS_TOKEN,
        'new-access-token',
      );
    });
  });

  describe('restoreSession', () => {
    it('clears auth when no persisted tokens exist', async () => {
      mockedSecureStorage.getItem.mockResolvedValue(null);

      await authService.restoreSession();

      const state = useAuthStore.getState();
      expect(state.isAuthenticated).toBe(false);
      expect(state.user).toBeNull();
      expect(state.loading).toBe(false);
    });
  });
});
