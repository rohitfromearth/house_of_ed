import type { AuthTokens, User } from '@/types/auth.types';

export type ApiErrorResponse = {
  message: string;
};

export type FreeApiAvatar = {
  url: string;
};

export type FreeApiUserDto = {
  _id: string;
  email: string;
  username: string;
  role: string;
  avatar?: FreeApiAvatar;
};

export type FreeApiResponse<T> = {
  success: boolean;
  data: T;
};

export type FreeApiLoginData = {
  accessToken: string;
  refreshToken: string;
  user: FreeApiUserDto;
};

export type FreeApiUserRole = 'USER' | 'ADMIN';

export const FREEAPI_DEFAULT_REGISTER_ROLE: FreeApiUserRole = 'USER';

export type FreeApiRegisterRequest = {
  email: string;
  password: string;
  role: FreeApiUserRole;
  username: string;
};

export type FreeApiRegisterData = {
  user: FreeApiUserDto;
};

export type FreeApiRefreshData = {
  accessToken: string;
  refreshToken: string;
};

export type LoginRequest = {
  username: string;
  password: string;
};

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  username: string;
  role?: FreeApiUserRole;
};

export type RegisterResponse = FreeApiUserDto;

export type MeResponse = FreeApiUserDto;

export type AuthSession = {
  user: User;
  tokens: AuthTokens;
};

export type RefreshTokenRequest = {
  refreshToken: string;
};

export type RefreshTokenResponse = {
  tokens: AuthTokens;
};

export type FreeApiProductDto = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  thumbnail: string;
  images?: string[];
};

export type FreeApiProductsPageData = {
  data: FreeApiProductDto[];
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
};

export type RandomUserName = {
  first: string;
  last: string;
};

export type RandomUserPicture = {
  large: string;
  medium: string;
  thumbnail: string;
};

export type FreeApiRandomUserDto = {
  id: number;
  email: string;
  name: RandomUserName;
  picture: RandomUserPicture;
};

export type FreeApiRandomUsersPageData = {
  data: FreeApiRandomUserDto[];
  page: number;
  limit: number;
};

export type RandomUserResult = Pick<FreeApiRandomUserDto, 'name' | 'picture'>;

export type DummyJsonProduct = FreeApiProductDto;

export function mapApiUser(apiUser: FreeApiUserDto): User {
  return {
    id: apiUser._id,
    email: apiUser.email,
    username: apiUser.username,
    name: apiUser.username,
    role: apiUser.role,
    image: apiUser.avatar?.url,
  };
}
