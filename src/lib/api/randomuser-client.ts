import { create, type AxiosInstance } from 'axios';

import { API_BASE_URLS } from '@/constants/api-contract';

const API_TIMEOUT_MS = 30_000;

export const randomuserClient: AxiosInstance = create({
  baseURL: API_BASE_URLS.RANDOM_USER,
  timeout: API_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
  },
});
