// export type RootStackParamList = {
//   Main: undefined;
//   SplashScreen: undefined
//   Login: undefined;
//   Signup: undefined;

// };

// export type TabName = 'Home' | 'Dashboard' | 'Settings';

// export type HomeStackParamList = {
//   Home: undefined;
//   HomeDetail: { id: string; title: string };
//   Profile: undefined;
// };

// export type DashboardStackParamList = {
//   Dashboard: undefined;
//   DashboardDetail: { id: string };
//   Analytics: undefined;
// };

// export type SettingsStackParamList = {
//   Settings: undefined;
//   SettingsDetail: { section: string };
//   About: undefined;
// };

// // Screen component type
// export interface ScreenComponent {
//   component: React.ComponentType<any>;
//   options?: any;
// }

// // Tab configuration
// export interface TabConfig {
//   name: TabName;
//   icon: string;
//   screens: Record<string, ScreenComponent>;
//   initialScreen: string;
// }

// // Navigation state interface
// export interface NavigationState {
//   activeTab: TabName;
//   isNavBarVisible: boolean;
//   homeStack: string[];
//   dashboardStack: string[];
//   settingsStack: string[];
//   homeParams: Record<string, any>;
//   dashboardParams: Record<string, any>;
//   settingsParams: Record<string, any>;
// }

// // Navigation actions interface
// export interface NavigationActions {
//   navigate: (screen: string, params?: any, showNavBar?: boolean) => void;
//   goBack: () => void;
//   switchTab: (tab: TabName) => void;
//   resetStack: (tab?: TabName) => void;
//   showNavBar: () => void;
//   hideNavBar: () => void;
//   toggleNavBar: () => void;
//   getCurrentScreen: () => string;
//   canGoBack: () => boolean;
// }



// import React from 'react';

// export type RootStackParamList = {
//   Main: undefined;
//   SplashScreen: undefined;
//   Login: undefined;
//   Signup: undefined;
// };

// export type TabName = 'Home' | 'Dashboard' | 'Settings';

// // Screen component type
// export interface ScreenComponent {
//   component: React.ComponentType<any>;
//   options?: any;
// }

// // Navigation state interface
// export interface NavigationState {
//   activeTab: TabName;
//   isNavBarVisible: boolean;
//   homeStack: string[];
//   dashboardStack: string[];
//   settingsStack: string[];
//   homeParams: Record<string, any>;
//   dashboardParams: Record<string, any>;
//   settingsParams: Record<string, any>;
// }

import React from 'react';

export type RootStackParamList = {
  Main: undefined;
  SplashScreen: undefined;
  Login: undefined;
  Signup: undefined;
};

export type TabName = 'Home' | 'Dashboard' | 'Settings';

// Screen component type
export interface ScreenComponent {
  component: React.ComponentType<any>;
  options?: any;
}

// Navigation history item type
export interface NavigationHistoryItem {
  tab: TabName;
  screen: string;
  params?: any;
}

// Navigation state interface - Updated with history
export interface NavigationState {
  activeTab: TabName;
  isNavBarVisible: boolean;
  homeStack: string[];
  dashboardStack: string[];
  settingsStack: string[];
  homeParams: Record<string, any>;
  dashboardParams: Record<string, any>;
  settingsParams: Record<string, any>;
  navigationHistory?: NavigationHistoryItem[]; // Optional for backward compatibility
}