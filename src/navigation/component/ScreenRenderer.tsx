// import React from 'react';
// import { useAppSelector } from '../../navigation/store/hooks/redux';
// import { getTabConfig } from '../../config/tabsConfig';

// const ScreenRenderer: React.FC = () => {
//   const { activeTab, homeStack, dashboardStack, settingsStack, homeParams, dashboardParams, settingsParams } = useAppSelector(state => state.navigation);

//   const renderCurrentScreen = () => {
//     const tabConfig = getTabConfig(activeTab);
    
//     if (!tabConfig) {
//       console.warn(`Tab configuration not found for: ${activeTab}`);
//       return null;
//     }

//     // Get current screen from stack
//     let currentScreen: string;
//     let params: any = {};

//     switch (activeTab) {
//       case 'Home':
//         currentScreen = homeStack[homeStack.length - 1];
//         params = homeParams[currentScreen] || {};
//         break;
//       case 'Dashboard':
//         currentScreen = dashboardStack[dashboardStack.length - 1];
//         params = dashboardParams[currentScreen] || {};
//         break;
//       case 'Settings':
//         currentScreen = settingsStack[settingsStack.length - 1];
//         params = settingsParams[currentScreen] || {};
//         break;
//       default:
//         currentScreen = tabConfig.initialScreen;
//     }

//     // Get screen component from configuration
//     const screenConfig = tabConfig.screens[currentScreen];
    
//     if (!screenConfig) {
//       console.warn(`Screen "${currentScreen}" not found in ${activeTab} tab configuration`);
//       return null;
//     }

//     const ScreenComponent = screenConfig.component;
    
//     return <ScreenComponent route={{ params }} navigation={{}} />;
//   };

//   return <>{renderCurrentScreen()}</>;
// };

// export default ScreenRenderer;


// Alternative ScreenRenderer that keeps components mounted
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