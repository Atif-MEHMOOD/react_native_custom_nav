// import React from 'react';

// import { TabConfig, TabName } from '../navigation/types/navigation';
// import HomeScreen from '../screens/home';
// import HomeDetailScreen from '../screens/homedetail';
// import DashboardScreen from '../screens/dashboard';
// import DashboardDetailScreen from '../screens/dashdetail';
// import SettingsScreen from '../screens/setting';
// import HomeInfoScreen from '../screens/HomeInfoScreen';

// // Tab configurations
// export const tabsConfig: TabConfig[] = [
//   {
//     name: 'Home',
//     icon: '🏠',
//     initialScreen: 'Home',
//     screens: {
//       Home: { component: HomeScreen},
//       HomeDetail: { component: HomeDetailScreen },
//       HomeInfo: { component: HomeInfoScreen }, 
//       // Replace with actual ProfileScreen
//     },
//   },
//   {
//     name: 'Dashboard',
//     icon: '📊',
//     initialScreen: 'Dashboard',
//     screens: {
//       Dashboard: { component: DashboardScreen },
//       DashboardDetail: { component: DashboardDetailScreen },
//       Analytics: { component: DashboardScreen }, // Replace with actual AnalyticsScreen
//     },
//   },
//   {
//     name: 'Settings',
//     icon: '⚙️',
//     initialScreen: 'Settings',
//     screens: {
//       Settings: { component: SettingsScreen },
//       SettingsDetail: { component: SettingsScreen }, // Replace with actual SettingsDetailScreen
//       About: { component: SettingsScreen }, // Replace with actual AboutScreen
//     },
//   },
// ];

// // Helper function to get tab config
// export const getTabConfig = (tabName: TabName): TabConfig | undefined => {
//   return tabsConfig.find(tab => tab.name === tabName);
// };

// // Helper function to get all screen names for a tab
// export const getTabScreenNames = (tabName: TabName): string[] => {
//   const config = getTabConfig(tabName);
//   return config ? Object.keys(config.screens) : [];
// };





// this is new codde
import HomeScreen from '../screens/home';
import HomeDetailScreen from '../screens/homedetail';
import HomeInfoScreen from '../screens/HomeInfoScreen';
import DashboardScreen from '../screens/dashboard';
import DashboardDetailScreen from '../screens/dashdetail';
import SettingsScreen from '../screens/setting';

// Import TabName type
import { TabName } from '../navigation/types/navigation';

export const SCREENS = {
  // Home Tab Screens
  Home: {
    component: HomeScreen,
    params: undefined,
    tab: 'Home' as const,
    isInitial: true
  },
  HomeDetail: {
    component: HomeDetailScreen,
    params: {} as { id: string; title: string },
    tab: 'Home' as const,

  },
  HomeInfo: {
    component: HomeInfoScreen,
    params: undefined ,
    tab: 'Home' as const,

  },
  Profile: {
    component: HomeScreen, 
    params: undefined ,
    tab: 'Home' as const,

  },
  
  // Dashboard Tab Screens
  Dashboard: {
    component: DashboardScreen,
    params: undefined ,
    tab: 'Dashboard' as const,
    isInitial: true
  },
  DashboardDetail: {
    component: DashboardDetailScreen,
    params: {} as { id: string },
    tab: 'Dashboard' as const,
  
  },
  Analytics: {
    component: DashboardScreen, // Replace with actual AnalyticsScreen
    params: {} as { period?: string },
    tab: 'Dashboard' as const,

  },
  
  // Settings Tab Screens
  Settings: {
    component: SettingsScreen,
    params: undefined as undefined,
    tab: 'Settings' as const,

  },
  SettingsDetail: {
    component: SettingsScreen, // Replace with actual SettingsDetailScreen
    params: {} as { section: string },
    tab: 'Settings' as const,

  },
  About: {
    component: SettingsScreen, // Replace with actual AboutScreen
    params: undefined as undefined,
    tab: 'Settings' as const,

  },
} as const;

// Auto-generate types from screens config
export type ScreenName = keyof typeof SCREENS;
export type ScreenParams<T extends ScreenName> = typeof SCREENS[T]['params'];

// Tab configuration type - FIXED: Use TabName instead of string
export interface TabConfig {
  name: TabName; // Changed from string to TabName
  icon: string;
  initialScreen: string;
  screens: Record<string, { component: React.ComponentType<any> }>;
}

// Auto-generate tab configs
export const tabsConfig: TabConfig[] = [
  {
    name: 'Home', // Now properly typed as TabName
    icon: '🏠',
    initialScreen: Object.entries(SCREENS).find(([_, config]) => 
      config.tab === 'Home' && 'isInitial' in config && config.isInitial)?.[0] || 'Home',
    screens: Object.fromEntries(
      Object.entries(SCREENS)
        .filter(([_, config]) => config.tab === 'Home')
        .map(([name, config]) => [name, { component: config.component }])
    )
  },
  {
    name: 'Dashboard', // Now properly typed as TabName
    icon: '📊',
    initialScreen: Object.entries(SCREENS).find(([_, config]) => 
      config.tab === 'Dashboard' && 'isInitial' in config && config.isInitial)?.[0] || 'Dashboard',
    screens: Object.fromEntries(
      Object.entries(SCREENS)
        .filter(([_, config]) => config.tab === 'Dashboard')
        .map(([name, config]) => [name, { component: config.component }])
    )
  },
  {
    name: 'Settings', // Now properly typed as TabName
    icon: '⚙️',
    initialScreen: Object.entries(SCREENS).find(([_, config]) => 
      config.tab === 'Settings' && 'isInitial' in config && config.isInitial)?.[0] || 'Settings',
    screens: Object.fromEntries(
      Object.entries(SCREENS)
        .filter(([_, config]) => config.tab === 'Settings')
        .map(([name, config]) => [name, { component: config.component }])
    )
  }
];

// Type-safe navigation function
export type NavigateFunction = <T extends ScreenName>(
  screen: T,
  ...args: ScreenParams<T> extends undefined 
    ? [params?: undefined, showNavBar?: boolean]
    : [params: ScreenParams<T>, showNavBar?: boolean]
) => void;

// Helper function to get screen config
export const getScreenConfig = (screenName: ScreenName) => {
  return SCREENS[screenName];
};

// Helper to get tab for screen
export const getTabForScreen = (screenName: ScreenName) => {
  return SCREENS[screenName].tab;
};

// Helper to get all screens for a tab
export const getTabScreens = (tabName: 'Home' | 'Dashboard' | 'Settings') => {
  return Object.entries(SCREENS)
    .filter(([_, config]) => config.tab === tabName)
    .reduce((acc, [name, config]) => ({
      ...acc,
      [name]: config
    }), {});
};

// Helper function to get tab config
export const getTabConfig = (tabName: string) => {
  return tabsConfig.find(tab => tab.name === tabName);
};