// import { getTabConfig } from '../../config/tabsConfig';
// import { useAppDispatch, useAppSelector } from '../../navigation/store/hooks/redux';
// import { 
//   goBack, 
//   hideNavBar, 
//   navigateInTab, 
//   resetTabToRoot, 
//   setActiveTab, 
//   showNavBar, 
//   toggleNavBar,
//   resetAllStacks
// } from '../../navigation/store/navigationslice';
// import { TabName, NavigationActions } from '../types/navigation';

// export const useAppNavigation = (): NavigationActions => {
//   const dispatch = useAppDispatch();
//   const navigationState = useAppSelector((state) => state.navigation);

//   const navigate = (screen: string, params?: any, showNavBar?: boolean) => {
//     // First, try to find which tab this screen belongs to
//     let targetTab: TabName | null = null;
    
//     // Check current tab first
//     const currentTabConfig = getTabConfig(navigationState.activeTab);
//     if (currentTabConfig?.screens[screen]) {
//       targetTab = navigationState.activeTab;
//     } else {
//       // Search in other tabs
//       const allTabs: TabName[] = ['Home', 'Dashboard', 'Settings'];
//       for (const tab of allTabs) {
//         const tabConfig = getTabConfig(tab);
//         if (tabConfig?.screens[screen]) {
//           targetTab = tab;
//           break;
//         }
//       }
//     }

//     if (targetTab) {
//       dispatch(navigateInTab({ 
//         tab: targetTab, 
//         screen, 
//         params, 
//         showNavBar // This was missing proper handling
//       }));
//     } else {
//       console.warn(`Screen "${screen}" not found in any tab configuration`);
//     }
//   };

//   const goBackAction = () => {
//     dispatch(goBack());
//   };

//   const switchTab = (tab: TabName) => {
//     dispatch(setActiveTab(tab));
//   };

//   const resetStack = (tab?: TabName) => {
//     if (tab) {
//       dispatch(resetTabToRoot(tab));
//     } else {
//       dispatch(resetAllStacks());
//     }
//   };

//   const showNavBarAction = () => {
//     dispatch(showNavBar());
//   };

//   const hideNavBarAction = () => {
//     dispatch(hideNavBar());
//   };

//   const toggleNavBarAction = () => {
//     dispatch(toggleNavBar());
//   };

//   const getCurrentScreen = (): string => {
//     const tab = navigationState.activeTab;
//     const stackKey = `${tab.toLowerCase()}Stack` as keyof Pick<typeof navigationState, 'homeStack' | 'dashboardStack' | 'settingsStack'>;
//     const stack = navigationState[stackKey];
//     return stack[stack.length - 1];
//   };

//   const canGoBack = (): boolean => {
//     const tab = navigationState.activeTab;
//     const stackKey = `${tab.toLowerCase()}Stack` as keyof Pick<typeof navigationState, 'homeStack' | 'dashboardStack' | 'settingsStack'>;
//     return navigationState[stackKey].length > 1;
//   };

//   return {
//     navigate,
//     goBack: goBackAction,
//     switchTab,
//     resetStack,
//     showNavBar: showNavBarAction,
//     hideNavBar: hideNavBarAction,
//     toggleNavBar: toggleNavBarAction,
//     getCurrentScreen,
//     canGoBack,
//   };
// };

// hooks/useNavigation.ts

// // this is new code
// import { getTabForScreen, ScreenName, ScreenParams, SCREENS } from '../../config/tabsConfig';
// import { useAppDispatch, useAppSelector } from '../../navigation/store/hooks/redux';
// import { 
//   goBack, 
//   hideNavBar, 
//   navigateInTab, 
//   resetTabToRoot, 
//   setActiveTab, 
//   showNavBar, 
//   toggleNavBar,
//   resetAllStacks
// } from '../../navigation/store/navigationslice';
// import { TabName } from '../types/navigation';

// export interface NavigationActions {
//   navigate: <T extends ScreenName>(
//     screen: T,
//     ...args: ScreenParams<T> extends undefined 
//       ? [params?: undefined, showNavBar?: boolean]
//       : [params: ScreenParams<T>, showNavBar?: boolean]
//   ) => void;
//   goBack: () => void;
//   switchTab: (tab: TabName) => void;
//   resetStack: (tab?: TabName) => void;
//   showNavBar: () => void;
//   hideNavBar: () => void;
//   toggleNavBar: () => void;
//   getCurrentScreen: () => string;
//   canGoBack: () => boolean;
// }

// export const useAppNavigation = (): NavigationActions => {
//   const dispatch = useAppDispatch();
//   const navigationState = useAppSelector((state) => state.navigation);

//   const navigate = <T extends ScreenName>(
//     screen: T,
//     ...args: ScreenParams<T> extends undefined 
//       ? [params?: undefined, showNavBar?: boolean]
//       : [params: ScreenParams<T>, showNavBar?: boolean]
//   ) => {
//     // Validate screen exists
//     if (!SCREENS[screen]) {
//       console.error(`Screen "${screen}" is not defined in SCREENS config`);
//       return;
//     }

//     const [params, showNavBar] = args;
//     const targetTab = getTabForScreen(screen);

//     // Navigate to the screen in the appropriate tab
//     dispatch(navigateInTab({ 
//       tab: targetTab, 
//       screen, 
//       params, 
//       showNavBar 
//     }));

//     // Switch to the target tab if it's different from current
//     if (targetTab !== navigationState.activeTab) {
//       dispatch(setActiveTab(targetTab));
//     }
//   };

//   const goBackAction = () => {
//     if (canGoBack()) {
//       dispatch(goBack());
//     } else {
//       console.warn('Cannot go back: no screens in the current tab stack');
//     }
//   };

//   const switchTab = (tab: TabName) => {
//     if (navigationState.activeTab !== tab) {
//       dispatch(setActiveTab(tab));
//     }
//   };

//   const resetStack = (tab?: TabName) => {
//     if (tab) {
//       dispatch(resetTabToRoot(tab));
//     } else {
//       dispatch(resetAllStacks());
//     }
//   };

//   const showNavBarAction = () => {
//     dispatch(showNavBar());
//   };

//   const hideNavBarAction = () => {
//     dispatch(hideNavBar());
//   };

//   const toggleNavBarAction = () => {
//     dispatch(toggleNavBar());
//   };

//   const getCurrentScreen = (): string => {
//     const tab = navigationState.activeTab;
//     const stackKey = `${tab.toLowerCase()}Stack` as keyof Pick<
//       typeof navigationState, 
//       'homeStack' | 'dashboardStack' | 'settingsStack'
//     >;
//     const stack = navigationState[stackKey];
//     return stack[stack.length - 1];
//   };

//   const canGoBack = (): boolean => {
//     const tab = navigationState.activeTab;
//     const stackKey = `${tab.toLowerCase()}Stack` as keyof Pick<
//       typeof navigationState, 
//       'homeStack' | 'dashboardStack' | 'settingsStack'
//     >;
//     return navigationState[stackKey].length > 1;
//   };

//   return {
//     navigate,
//     goBack: goBackAction,
//     switchTab,
//     resetStack,
//     showNavBar: showNavBarAction,
//     hideNavBar: hideNavBarAction,
//     toggleNavBar: toggleNavBarAction,
//     getCurrentScreen,
//     canGoBack,
//   };
// };

// hooks/useNavigation.ts - Fixed to match your working commented code exactly

// hooks/useNavigation.ts - Fixed to handle cross-tab navigation properly
// hooks/useNavigation.ts - Fixed to handle cross-tab navigation and back button properly

import React from 'react';
import { getTabForScreen, ScreenName, ScreenParams, SCREENS, getTabConfig } from '../../config/tabsConfig';
import { useAppDispatch, useAppSelector } from '../../navigation/store/hooks/redux';
import { 
  goBack, 
  hideNavBar, 
  navigateInTab, 
  resetTabToRoot, 
  setActiveTab, 
  showNavBar, 
  toggleNavBar,
  resetAllStacks,
  pushToNavigationHistory,
  popFromNavigationHistory
} from '../../navigation/store/navigationslice';
import { TabName } from '../types/navigation';
import { useFocusEffect } from '@react-navigation/native';
import { BackHandler } from 'react-native';

export interface NavigationActions {
  navigate: <T extends ScreenName>(
    screen: T,
    ...args: ScreenParams<T> extends undefined 
      ? [params?: undefined, showNavBar?: boolean]
      : [params: ScreenParams<T>, showNavBar?: boolean]
  ) => void;
  goBack: () => void;
  switchTab: (tab: TabName) => void;
  resetStack: (tab?: TabName) => void;
  showNavBar: () => void;
  hideNavBar: () => void;
  toggleNavBar: () => void;
  getCurrentScreen: () => string;
  canGoBack: () => boolean;
}

export const useAppNavigation = (): NavigationActions => {
  const dispatch = useAppDispatch();
  const navigationState = useAppSelector((state) => state.navigation);

  // Handle Android back button
  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        if (canGoBack()) {
          goBackAction();
          return true; // Prevent default behavior
        }
        return false; // Allow default behavior (close app)
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [navigationState])
  );

  const navigate = <T extends ScreenName>(
    screen: T,
    ...args: ScreenParams<T> extends undefined 
      ? [params?: undefined, showNavBar?: boolean]
      : [params: ScreenParams<T>, showNavBar?: boolean]
  ) => {
    // Validate screen exists
    if (!SCREENS[screen]) {
      console.error(`Screen "${screen}" is not defined in SCREENS config`);
      return;
    }

    const [params, showNavBar] = args;
    const targetTab = getTabForScreen(screen);
    const currentScreen = getCurrentScreen();
    const currentTab = navigationState.activeTab;

    // Store current location in navigation history for cross-tab navigation
    if (targetTab !== currentTab) {
      dispatch(pushToNavigationHistory({
        tab: currentTab,
        screen: currentScreen,
        params: getCurrentScreenParams()
      }));
    }
    
    // Switch tab FIRST if needed
    if (targetTab !== navigationState.activeTab) {
      dispatch(setActiveTab(targetTab));
    }
    
    // Then navigate to the screen in that tab
    dispatch(navigateInTab({ 
      tab: targetTab, 
      screen: screen as string, 
      params, 
      showNavBar 
    }));
  };

  const goBackAction = () => {
    // Check if we have cross-tab navigation history
    if (navigationState.navigationHistory && navigationState.navigationHistory.length > 0) {
      const previousLocation = navigationState.navigationHistory[navigationState.navigationHistory.length - 1];
      
      // Remove from history
      dispatch(popFromNavigationHistory());
      
      // Navigate back to previous tab and screen
      dispatch(setActiveTab(previousLocation.tab));
      dispatch(navigateInTab({
        tab: previousLocation.tab,
        screen: previousLocation.screen,
        params: previousLocation.params
      }));
    } else {
      // Normal back within same tab
      dispatch(goBack());
    }
  };

  const switchTab = (tab: TabName) => {
    dispatch(setActiveTab(tab));
  };

  const resetStack = (tab?: TabName) => {
    if (tab) {
      dispatch(resetTabToRoot(tab));
    } else {
      dispatch(resetAllStacks());
    }
  };

  const showNavBarAction = () => {
    dispatch(showNavBar());
  };

  const hideNavBarAction = () => {
    dispatch(hideNavBar());
  };

  const toggleNavBarAction = () => {
    dispatch(toggleNavBar());
  };

  const getCurrentScreen = (): string => {
    const tab = navigationState.activeTab;
    const stackKey = `${tab.toLowerCase()}Stack` as keyof Pick<typeof navigationState, 'homeStack' | 'dashboardStack' | 'settingsStack'>;
    const stack = navigationState[stackKey];
    return stack[stack.length - 1];
  };

  const getCurrentScreenParams = (): any => {
    const tab = navigationState.activeTab;
    const currentScreen = getCurrentScreen();
    const paramsKey = `${tab.toLowerCase()}Params` as keyof Pick<typeof navigationState, 'homeParams' | 'dashboardParams' | 'settingsParams'>;
    return navigationState[paramsKey][currentScreen] || {};
  };

  const canGoBack = (): boolean => {
    // Can go back if there's navigation history OR if current tab stack has more than 1 screen
    if (navigationState.navigationHistory && navigationState.navigationHistory.length > 0) {
      return true;
    }
    
    const tab = navigationState.activeTab;
    const stackKey = `${tab.toLowerCase()}Stack` as keyof Pick<typeof navigationState, 'homeStack' | 'dashboardStack' | 'settingsStack'>;
    return navigationState[stackKey].length > 1;
  };

  return {
    navigate,
    goBack: goBackAction,
    switchTab,
    resetStack,
    showNavBar: showNavBarAction,
    hideNavBar: hideNavBarAction,
    toggleNavBar: toggleNavBarAction,
    getCurrentScreen,
    canGoBack,
  };
};