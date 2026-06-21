import {
  type AxiosError,
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';

const SENSITIVE_KEYS = new Set([
  'password',
  'accessToken',
  'refreshToken',
  'authorization',
]);

function sanitizeValue(key: string, value: unknown): unknown {
  if (SENSITIVE_KEYS.has(key.toLowerCase())) {
    return '[redacted]';
  }

  return value;
}

function sanitizeData(data: unknown): unknown {
  if (data === null || data === undefined) {
    return data;
  }

  if (Array.isArray(data)) {
    return data.map((item) => sanitizeData(item));
  }

  if (typeof data === 'object') {
    return Object.fromEntries(
      Object.entries(data as Record<string, unknown>).map(([key, value]) => [
        key,
        typeof value === 'object' && value !== null ? sanitizeData(value) : sanitizeValue(key, value),
      ]),
    );
  }

  return data;
}

function formatUrl(config: InternalAxiosRequestConfig): string {
  const base = config.baseURL ?? '';
  const path = config.url ?? '';
  return `${base}${path}`;
}

function logRequest(config: InternalAxiosRequestConfig, clientName: string): void {
  const method = (config.method ?? 'GET').toUpperCase();
  const url = formatUrl(config);

  console.groupCollapsed(`[API:${clientName}] → ${method} ${url}`);
  console.log('params:', sanitizeData(config.params));
  console.log('body:', sanitizeData(config.data));
  console.groupEnd();
}

function logResponse(response: AxiosResponse, clientName: string, startedAt: number): void {
  const method = (response.config.method ?? 'GET').toUpperCase();
  const url = formatUrl(response.config);
  const durationMs = Date.now() - startedAt;

  console.log(
    `[API:${clientName}] ← ${response.status} ${method} ${url} (${durationMs}ms)`,
    sanitizeData(response.data),
  );
}

function logError(error: AxiosError, clientName: string, startedAt: number): void {
  const config = error.config;
  const method = (config?.method ?? 'GET').toUpperCase();
  const url = config ? formatUrl(config) : 'unknown';
  const durationMs = Date.now() - startedAt;
  const status = error.response?.status ?? 'network';

  console.warn(
    `[API:${clientName}] ✗ ${status} ${method} ${url} (${durationMs}ms)`,
    sanitizeData(error.response?.data ?? error.message),
  );
}

export function setupApiLogging(client: AxiosInstance, clientName: string): void {
  if (!__DEV__) {
    return;
  }

  client.interceptors.request.use((config) => {
    (config as InternalAxiosRequestConfig & { metadata?: { startedAt: number } }).metadata = {
      startedAt: Date.now(),
    };

    logRequest(config, clientName);
    return config;
  });

  client.interceptors.response.use(
    (response) => {
      const startedAt =
        (response.config as InternalAxiosRequestConfig & { metadata?: { startedAt: number } })
          .metadata?.startedAt ?? Date.now();

      logResponse(response, clientName, startedAt);
      return response;
    },
    (error: AxiosError) => {
      const startedAt =
        (error.config as InternalAxiosRequestConfig & { metadata?: { startedAt: number } })
          ?.metadata?.startedAt ?? Date.now();

      logError(error, clientName, startedAt);
      return Promise.reject(error);
    },
  );
}
