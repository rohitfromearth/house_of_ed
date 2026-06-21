export const API_BASE_URLS = {
  FREEAPI: 'https://api.freeapi.app/api/v1',
  DUMMYJSON: 'https://dummyjson.com',
  RANDOM_USER: 'https://randomuser.me',
} as const;

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export type AuthenticationRequirement =
  | 'none'
  | 'bearer-access-token'
  | 'optional-bearer-access-token';

export type ApiErrorContract = {
  status: number;
  description: string;
  bodyShape: string;
};

export type EndpointContract = {
  id: string;
  baseUrl: (typeof API_BASE_URLS)[keyof typeof API_BASE_URLS];
  path: string;
  method: HttpMethod;
  authentication: AuthenticationRequirement;
  requestBody: string | null;
  responseBody: string;
  errorResponses: readonly ApiErrorContract[];
  notes?: string;
};

export const AUTH_ENDPOINTS = {
  LOGIN: {
    id: 'auth.login',
    baseUrl: API_BASE_URLS.DUMMYJSON,
    path: '/auth/login',
    method: 'POST',
    authentication: 'none',
    requestBody: '{ username: string; password: string; expiresInMins?: number }',
    responseBody:
      '{ id: number; username: string; email: string; firstName: string; lastName: string; gender: string; image: string; accessToken: string; refreshToken: string }',
    errorResponses: [
      {
        status: 400,
        description: 'Invalid credentials or malformed request body',
        bodyShape: '{ message: string }',
      },
    ],
    notes:
      'Alias documented at /user/login. Credentials come from dummyjson.com/users. Tokens are also set as cookies.',
  },
  REFRESH: {
    id: 'auth.refresh',
    baseUrl: API_BASE_URLS.DUMMYJSON,
    path: '/auth/refresh',
    method: 'POST',
    authentication: 'optional-bearer-access-token',
    requestBody: '{ refreshToken?: string; expiresInMins?: number }',
    responseBody: '{ accessToken: string; refreshToken: string }',
    errorResponses: [
      {
        status: 401,
        description: 'Missing or invalid refresh token',
        bodyShape: '{ message: string }',
      },
    ],
    notes: 'Refresh token may be supplied in the JSON body or via cookies.',
  },
  REGISTER: {
    id: 'auth.register',
    baseUrl: API_BASE_URLS.DUMMYJSON,
    path: '/users/add',
    method: 'POST',
    authentication: 'none',
    requestBody:
      '{ firstName: string; lastName: string; age?: number; email?: string; role?: string; ...user fields }',
    responseBody:
      '{ id: number; firstName: string; lastName: string; role: string; ...user fields }',
    errorResponses: [
      {
        status: 400,
        description: 'Malformed request body',
        bodyShape: '{ message: string }',
      },
    ],
    notes:
      'DummyJSON has no /auth/register route. Registration is simulated via POST /users/add and does not return tokens.',
  },
} as const satisfies Record<string, EndpointContract>;

export const PROFILE_ENDPOINTS = {
  CURRENT_USER: {
    id: 'profile.current-user',
    baseUrl: API_BASE_URLS.DUMMYJSON,
    path: '/auth/me',
    method: 'GET',
    authentication: 'bearer-access-token',
    requestBody: null,
    responseBody:
      '{ id: number; firstName: string; lastName: string; username: string; email: string; gender: string; image: string; role: string; ...extended user fields }',
    errorResponses: [
      {
        status: 401,
        description: 'Missing or invalid access token',
        bodyShape: '{ message: string }',
      },
    ],
    notes: 'Requires Authorization: Bearer <accessToken>. Alias documented at /user/me.',
  },
  USER_BY_ID: {
    id: 'profile.user-by-id',
    baseUrl: API_BASE_URLS.DUMMYJSON,
    path: '/users/{id}',
    method: 'GET',
    authentication: 'none',
    requestBody: null,
    responseBody:
      '{ id: number; firstName: string; lastName: string; email: string; username: string; role: string; ...extended user fields }',
    errorResponses: [
      {
        status: 404,
        description: 'User not found',
        bodyShape: '{ message: string }',
      },
    ],
    notes: 'Public profile lookup by numeric user id.',
  },
} as const satisfies Record<string, EndpointContract>;

export const RANDOM_USER_ENDPOINTS = {
  SINGLE_RANDOM_USER: {
    id: 'random-users.single',
    baseUrl: API_BASE_URLS.RANDOM_USER,
    path: '/api/',
    method: 'GET',
    authentication: 'none',
    requestBody: null,
    responseBody:
      '{ results: [{ gender: string; name: { title: string; first: string; last: string }; email: string; location: object; login: object; picture: object; nat: string; ... }]; info: { seed: string; results: number; page: number; version: string } }',
    errorResponses: [
      {
        status: 500,
        description: 'Service unavailable',
        bodyShape: '{ error: string }',
      },
    ],
    notes:
      'Supports query params such as results, gender, nat, seed, page, inc, and exc. Default returns one random user.',
  },
} as const satisfies Record<string, EndpointContract>;

export const RANDOM_PRODUCT_ENDPOINTS = {
  SINGLE_PRODUCT_BY_ID: {
    id: 'random-products.by-id',
    baseUrl: API_BASE_URLS.DUMMYJSON,
    path: '/products/{id}',
    method: 'GET',
    authentication: 'none',
    requestBody: null,
    responseBody:
      '{ id: number; title: string; description: string; category: string; price: number; discountPercentage: number; rating: number; stock: number; brand: string; thumbnail: string; images: string[]; ... }',
    errorResponses: [
      {
        status: 404,
        description: 'Product not found',
        bodyShape: '{ message: string }',
      },
    ],
    notes:
      'DummyJSON has no dedicated /products/random route. Assignment random-product behavior is typically implemented by requesting a random id in range 1..194.',
  },
  PRODUCTS_SAMPLE: {
    id: 'random-products.sample',
    baseUrl: API_BASE_URLS.DUMMYJSON,
    path: '/products',
    method: 'GET',
    authentication: 'none',
    requestBody: null,
    responseBody: '{ products: Product[]; total: number; skip: number; limit: number }',
    errorResponses: [
      {
        status: 400,
        description: 'Invalid query parameters',
        bodyShape: '{ message: string }',
      },
    ],
    notes:
      'Alternative random-product strategy: GET /products?limit=1&skip=<randomSkip> using total=194.',
  },
} as const satisfies Record<string, EndpointContract>;

export const API_CONTRACT = {
  auth: AUTH_ENDPOINTS,
  profile: PROFILE_ENDPOINTS,
  randomUsers: RANDOM_USER_ENDPOINTS,
  randomProducts: RANDOM_PRODUCT_ENDPOINTS,
} as const;

export type AuthEndpointKey = keyof typeof AUTH_ENDPOINTS;
export type ProfileEndpointKey = keyof typeof PROFILE_ENDPOINTS;
export type RandomUserEndpointKey = keyof typeof RANDOM_USER_ENDPOINTS;
export type RandomProductEndpointKey = keyof typeof RANDOM_PRODUCT_ENDPOINTS;

export function getEndpointUrl(
  endpoint: EndpointContract,
  pathParams?: Record<string, string>,
): string {
  let path = endpoint.path;

  if (pathParams) {
    for (const [key, value] of Object.entries(pathParams)) {
      path = path.replace(`{${key}}`, value);
    }
  }

  return `${endpoint.baseUrl}${path}`;
}
