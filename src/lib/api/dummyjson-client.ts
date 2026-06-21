import {
  create,
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';

import { API_BASE_URLS } from '@/constants/api-contract';
import { formatAuthHeader } from '@/lib/api/auth-header';
import { getAccessToken } from '@/lib/api/token-provider';

const API_TIMEOUT_MS = 30_000;
const DUMMYJSON_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? API_BASE_URLS.DUMMYJSON;

export const dummyjsonClient: AxiosInstance = create({
  baseURL: DUMMYJSON_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
  },
});

dummyjsonClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const accessToken = await getAccessToken();

    if (accessToken) {
      config.headers.Authorization = formatAuthHeader(accessToken);
    }

    return config;
  },
  (error) => Promise.reject(error),
);

dummyjsonClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => Promise.reject(error),
);
