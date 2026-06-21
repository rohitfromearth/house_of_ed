import { create } from 'zustand';

import type { AuthState, AuthTokens, User } from '@/types/auth.types';

type AuthStore = AuthState & {
  setLoading: (loading: boolean) => void;
  setAuthenticated: (user: User, tokens: AuthTokens) => void;
  restoreAuth: (user: User, tokens: AuthTokens) => void;
  updateTokens: (tokens: AuthTokens) => void;
  clearAuth: () => void;
};

const initialState: AuthState = {
  user: null,
  tokens: null,
  isAuthenticated: false,
  loading: false,
};

export const useAuthStore = create<AuthStore>((set) => ({
  ...initialState,
  setLoading: (loading) => set({ loading }),
  setAuthenticated: (user, tokens) =>
    set({
      user,
      tokens,
      isAuthenticated: true,
      loading: false,
    }),
  restoreAuth: (user, tokens) =>
    set({
      user,
      tokens,
      isAuthenticated: true,
      loading: false,
    }),
  updateTokens: (tokens) =>
    set((state) => ({
      ...state,
      tokens,
    })),
  clearAuth: () => set({ ...initialState }),
}));
