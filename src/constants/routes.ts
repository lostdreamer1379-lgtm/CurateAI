export const ROUTES = {
  HOME: '/',
  LIBRARY: '/library',
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
