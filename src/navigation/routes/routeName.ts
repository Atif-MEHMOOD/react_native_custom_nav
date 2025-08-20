export const ROUTES = {
  // Root Stack Routes
  MAIN: 'Main' as const,
  LOGIN: 'Login' as const,
  SIGNUP: 'Signup' as const,

  // Home Stack Routes
  HOME: 'Home' as const,
  HOME_DETAIL: 'HomeDetail' as const,
  PROFILE: 'Profile' as const,

  // Dashboard Stack Routes
  DASHBOARD: 'Dashboard' as const,
  DASHBOARD_DETAIL: 'DashboardDetail' as const,
  ANALYTICS: 'Analytics' as const,

  // Settings Stack Routes
  SETTINGS: 'Settings' as const,
  SETTINGS_DETAIL: 'SettingsDetail' as const,
  ABOUT: 'About' as const,
} as const;
export type RouteNames = typeof ROUTES[keyof typeof ROUTES];
