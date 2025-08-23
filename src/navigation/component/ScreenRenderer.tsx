
import React from 'react';
import { View } from 'react-native';
import { useAppSelector } from '../../navigation/store/hooks/redux';
import { getTabConfig } from '../../config/tabsConfig';

const PersistentScreenRenderer: React.FC = () => {
  const { 
    activeTab, 
    homeStack, 
    dashboardStack, 
    settingsStack, 
    homeParams, 
    dashboardParams, 
    settingsParams 
  } = useAppSelector(state => state.navigation);

  const renderTabScreens = (tabName: 'Home' | 'Dashboard' | 'Settings') => {
    const tabConfig = getTabConfig(tabName);
    if (!tabConfig) return null;

    let currentScreen: string;
    let params: any = {};
    let stack: string[];

    switch (tabName) {
      case 'Home':
        stack = homeStack;
        currentScreen = homeStack[homeStack.length - 1];
        params = homeParams[currentScreen] || {};
        break;
      case 'Dashboard':
        stack = dashboardStack;
        currentScreen = dashboardStack[dashboardStack.length - 1];
        params = dashboardParams[currentScreen] || {};
        break;
      case 'Settings':
        stack = settingsStack;
        currentScreen = settingsStack[settingsStack.length - 1];
        params = settingsParams[currentScreen] || {};
        break;
      default:
        return null;
    }

    const screenConfig = tabConfig.screens[currentScreen];
    if (!screenConfig) return null;

    const ScreenComponent = screenConfig.component;
    const isVisible = activeTab === tabName;

    return (
      <View
        key={tabName}
        style={{
          flex: 1,
          display: isVisible ? 'flex' : 'none',
        }}
      >
        <ScreenComponent route={{ params }} navigation={{}} />
      </View>
    );
  };

  return (
    <View style={{ flex: 1 }}>
      {renderTabScreens('Home')}
      {renderTabScreens('Dashboard')}
      {renderTabScreens('Settings')}
    </View>
  );
};

export default PersistentScreenRenderer;