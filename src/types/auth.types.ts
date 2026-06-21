export type User = {
  id: string;
  email: string;
  name: string;
  role: string;
  username?: string;
  image?: string;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken?: string;
};

export type AuthState = {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  loading: boolean;
};
