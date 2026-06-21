export const AUTH_API_PATHS = {
  LOGIN: '/users/login',
  REGISTER: '/users/register',
  ME: '/users/current-user',
  LOGOUT: '/users/logout',
  REFRESH: '/users/refresh-token',
} as const;

export const COURSE_API_PATHS = {
  PRODUCTS: '/public/randomproducts',
  PRODUCT_SEARCH: '/public/randomproducts',
} as const;

export const RANDOM_USER_API_PATHS = {
  USERS: '/public/randomusers',
  USER_BY_ID: '/public/randomusers',
} as const;
