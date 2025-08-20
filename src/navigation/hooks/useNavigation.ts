import { getTabConfig } from '../../config/tabsConfig';
import { useAppDispatch, useAppSelector } from '../../navigation/store/hooks/redux';
import { 
  goBack, 
  hideNavBar, 
  navigateInTab, 
  resetTabToRoot, 
  setActiveTab, 
  showNavBar, 
  toggleNavBar,
  resetAllStacks
} from '../../navigation/store/navigationslice';
import { TabName, NavigationActions } from '../types/navigation';

export const useAppNavigation = (): NavigationActions => {
  const dispatch = useAppDispatch();
  const navigationState = useAppSelector((state) => state.navigation);

  const navigate = (screen: string, params?: any, showNavBar?: boolean) => {
    // First, try to find which tab this screen belongs to
    let targetTab: TabName | null = null;
    
    // Check current tab first
    const currentTabConfig = getTabConfig(navigationState.activeTab);
    if (currentTabConfig?.screens[screen]) {
      targetTab = navigationState.activeTab;
    } else {
      // Search in other tabs
      const allTabs: TabName[] = ['Home', 'Dashboard', 'Settings'];
      for (const tab of allTabs) {
        const tabConfig = getTabConfig(tab);
        if (tabConfig?.screens[screen]) {
          targetTab = tab;
          break;
        }
      }
    }

    if (targetTab) {
      dispatch(navigateInTab({ 
        tab: targetTab, 
        screen, 
        params, 
        showNavBar // This was missing proper handling
      }));
    } else {
      console.warn(`Screen "${screen}" not found in any tab configuration`);
    }
  };

  const goBackAction = () => {
    dispatch(goBack());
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

  const canGoBack = (): boolean => {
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