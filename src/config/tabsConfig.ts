import React from 'react';

import { TabConfig, TabName } from '../navigation/types/navigation';
import HomeScreen from '../screens/home';
import HomeDetailScreen from '../screens/homedetail';
import DashboardScreen from '../screens/dashboard';
import DashboardDetailScreen from '../screens/dashdetail';
import SettingsScreen from '../screens/setting';
import HomeInfoScreen from '../screens/HomeInfoScreen';

// Tab configurations
export const tabsConfig: TabConfig[] = [
  {
    name: 'Home',
    icon: '🏠',
    initialScreen: 'Home',
    screens: {
      Home: { component: HomeScreen},
      HomeDetail: { component: HomeDetailScreen },
      HomeInfo: { component: HomeInfoScreen }, 
      // Replace with actual ProfileScreen
    },
  },
  {
    name: 'Dashboard',
    icon: '📊',
    initialScreen: 'Dashboard',
    screens: {
      Dashboard: { component: DashboardScreen },
      DashboardDetail: { component: DashboardDetailScreen },
      Analytics: { component: DashboardScreen }, // Replace with actual AnalyticsScreen
    },
  },
  {
    name: 'Settings',
    icon: '⚙️',
    initialScreen: 'Settings',
    screens: {
      Settings: { component: SettingsScreen },
      SettingsDetail: { component: SettingsScreen }, // Replace with actual SettingsDetailScreen
      About: { component: SettingsScreen }, // Replace with actual AboutScreen
    },
  },
];

// Helper function to get tab config
export const getTabConfig = (tabName: TabName): TabConfig | undefined => {
  return tabsConfig.find(tab => tab.name === tabName);
};

// Helper function to get all screen names for a tab
export const getTabScreenNames = (tabName: TabName): string[] => {
  const config = getTabConfig(tabName);
  return config ? Object.keys(config.screens) : [];
};