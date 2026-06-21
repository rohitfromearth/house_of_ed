import { apiClient } from '@/lib/api/client';
import { AUTH_API_PATHS } from '@/lib/api/endpoints';
import type {
  AuthSession,
  FreeApiLoginData,
  FreeApiRefreshData,
  FreeApiRegisterData,
  FreeApiRegisterRequest,
  FreeApiResponse,
  FreeApiUserDto,
  LoginRequest,
  MeResponse,
  RefreshTokenRequest,
  RefreshTokenResponse,
  RegisterRequest,
  RegisterResponse,
} from '@/lib/api/types';
import { FREEAPI_DEFAULT_REGISTER_ROLE, mapApiUser } from '@/lib/api/types';
import { toAuthError } from '@/services/auth/auth.errors';

function toFreeApiRegisterRequest(credentials: RegisterRequest): FreeApiRegisterRequest {
  return {
    email: credentials.email,
    password: credentials.password,
    username: credentials.username,
    role: credentials.role ?? FREEAPI_DEFAULT_REGISTER_ROLE,
  };
}

export class AuthRepository {
  async login(credentials: LoginRequest): Promise<AuthSession> {
    try {
      const { data } = await apiClient.post<FreeApiResponse<FreeApiLoginData>>(
        AUTH_API_PATHS.LOGIN,
        credentials,
      );

      const { accessToken, refreshToken, user } = data.data;

      return {
        user: mapApiUser(user),
        tokens: {
          accessToken,
          refreshToken,
        },
      };
    } catch (error) {
      throw toAuthError(error);
    }
  }

  async register(credentials: RegisterRequest): Promise<RegisterResponse> {
    try {
      const { data } = await apiClient.post<FreeApiResponse<FreeApiRegisterData>>(
        AUTH_API_PATHS.REGISTER,
        toFreeApiRegisterRequest(credentials),
      );

      return data.data.user;
    } catch (error) {
      throw toAuthError(error);
    }
  }

  async logout(): Promise<void> {
    return Promise.resolve();
  }

  async refreshToken(request: RefreshTokenRequest): Promise<RefreshTokenResponse> {
    try {
      const { data } = await apiClient.post<FreeApiResponse<FreeApiRefreshData>>(
        AUTH_API_PATHS.REFRESH,
        request,
      );

      return {
        tokens: {
          accessToken: data.data.accessToken,
          refreshToken: data.data.refreshToken,
        },
      };
    } catch (error) {
      throw toAuthError(error);
    }
  }

  async getCurrentUser(): Promise<MeResponse> {
    try {
      const { data } = await apiClient.get<FreeApiResponse<FreeApiUserDto>>(AUTH_API_PATHS.ME);
      return data.data;
    } catch (error) {
      throw toAuthError(error);
    }
  }
}

export const authRepository = new AuthRepository();
