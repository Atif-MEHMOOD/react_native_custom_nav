

// import { createSlice, PayloadAction } from '@reduxjs/toolkit';
// import { NavigationState, TabName } from '../types/navigation';

// const initialState: NavigationState = {
//   isNavBarVisible: true,
//   activeTab: 'Home',
//   homeStack: ['Home'],
//   dashboardStack: ['Dashboard'],
//   settingsStack: ['Settings'],
//   homeParams: {},
//   dashboardParams: {},
//   settingsParams: {},
// };

// const navigationSlice = createSlice({
//   name: 'navigation',
//   initialState,
//   reducers: {
    
//     // NavBar visibility
//     toggleNavBar: (state) => {
//       state.isNavBarVisible = !state.isNavBarVisible;
//     },
//     showNavBar: (state) => {
//       state.isNavBarVisible = true;
//     },
//     hideNavBar: (state) => {
//       console.log('nav bar is being hidden called')
//       state.isNavBarVisible = false;
//     },

//     // Tab switching
//     setActiveTab: (state, action: PayloadAction<TabName>) => {
//       const tab = action.payload;
      
//       // If clicking same tab and not at root, reset to root
//       if (state.activeTab === tab) {
//         const stackKey = `${tab.toLowerCase()}Stack` as keyof Pick<NavigationState, 'homeStack' | 'dashboardStack' | 'settingsStack'>;
//         const paramsKey = `${tab.toLowerCase()}Params` as keyof Pick<NavigationState, 'homeParams' | 'dashboardParams' | 'settingsParams'>;

//         if (state[stackKey].length > 1) {
//           state[stackKey] = [tab];
//           state[paramsKey] = {};
//         }
//       } else {
//         state.activeTab = tab;
//       }
      
//       // Always show navbar when switching tabs
//       state.isNavBarVisible = true;
//     },

//     // Navigate within a tab stack
//     navigateInTab: (state, action: PayloadAction<{
//       tab?: TabName;
//       screen: string;
//       params?: any;
//       showNavBar?: boolean;
//     }>) => {
//       const { tab = state.activeTab, screen, params = {}, showNavBar } = action.payload;
//       const stackKey = `${tab.toLowerCase()}Stack` as keyof Pick<NavigationState, 'homeStack' | 'dashboardStack' | 'settingsStack'>;
//       const paramsKey = `${tab.toLowerCase()}Params` as keyof Pick<NavigationState, 'homeParams' | 'dashboardParams' | 'settingsParams'>;

//       state.activeTab = tab;
//       state[stackKey] = [...state[stackKey], screen];
//       state[paramsKey] = { ...state[paramsKey], [screen]: params };
      
//       if (showNavBar !== undefined) {
//         state.isNavBarVisible = showNavBar;
//       }
//     },

//     // Go back in current tab
//     goBack: (state) => {
//       const tab = state.activeTab;
//       const stackKey = `${tab.toLowerCase()}Stack` as keyof Pick<NavigationState, 'homeStack' | 'dashboardStack' | 'settingsStack'>;

//       if (state[stackKey].length > 1) {
//         // Remove the last screen from stack
//         state[stackKey] = state[stackKey].slice(0, -1);
        
//         // Check if we're now at a root screen after going back
//         const rootScreens = ['Home', 'Dashboard', 'Settings'];
//         const currentScreen = state[stackKey][state[stackKey].length - 1];
        
//         // Show navbar when going back to root screens
//         if (rootScreens.includes(currentScreen)) {
//           state.isNavBarVisible = true;
//         }
//       }
//     },

//     // Reset tab to root
//     resetTabToRoot: (state, action: PayloadAction<TabName>) => {
//       const tab = action.payload;
//       const stackKey = `${tab.toLowerCase()}Stack` as keyof Pick<NavigationState, 'homeStack' | 'dashboardStack' | 'settingsStack'>;
//       const paramsKey = `${tab.toLowerCase()}Params` as keyof Pick<NavigationState, 'homeParams' | 'dashboardParams' | 'settingsParams'>;

//       state.activeTab = tab;
//       state[stackKey] = [tab];
//       state[paramsKey] = {};
      
//       // Always show navbar when resetting to root
//       state.isNavBarVisible = true;
//     },

//     // Reset all stacks
//     resetAllStacks: (state) => {
//       state.homeStack = ['Home'];
//       state.dashboardStack = ['Dashboard'];
//       state.settingsStack = ['Settings'];
//       state.homeParams = {};
//       state.dashboardParams = {};
//       state.settingsParams = {};
//       state.activeTab = 'Home';
//       state.isNavBarVisible = true;
//     },
//   },
  
// });

// export const {
//   toggleNavBar,
//   showNavBar,
//   hideNavBar,
//   setActiveTab,
//   navigateInTab,
//   goBack,
//   resetTabToRoot,
//   resetAllStacks,
// } = navigationSlice.actions;

// export default navigationSlice.reducer;

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { NavigationState, TabName } from '../types/navigation';

// Navigation history item type
interface NavigationHistoryItem {
  tab: TabName;
  screen: string;
  params?: any;
}

// Extended navigation state with history
interface ExtendedNavigationState extends NavigationState {
  navigationHistory: NavigationHistoryItem[];
}

const initialState: ExtendedNavigationState = {
  isNavBarVisible: true,
  activeTab: 'Home',
  homeStack: ['Home'],
  dashboardStack: ['Dashboard'],
  settingsStack: ['Settings'],
  homeParams: {},
  dashboardParams: {},
  settingsParams: {},
  navigationHistory: [], // New: Track cross-tab navigation
};

const navigationSlice = createSlice({
  name: 'navigation',
  initialState,
  reducers: {
    
    // NavBar visibility
    toggleNavBar: (state) => {
      state.isNavBarVisible = !state.isNavBarVisible;
    },
    showNavBar: (state) => {
      state.isNavBarVisible = true;
    },
    hideNavBar: (state) => {
      console.log('nav bar is being hidden called')
      state.isNavBarVisible = false;
    },

    // Navigation history management
    pushToNavigationHistory: (state, action: PayloadAction<NavigationHistoryItem>) => {
      state.navigationHistory.push(action.payload);
    },
    popFromNavigationHistory: (state) => {
      state.navigationHistory.pop();
    },
    clearNavigationHistory: (state) => {
      state.navigationHistory = [];
    },

    // Tab switching
    setActiveTab: (state, action: PayloadAction<TabName>) => {
      const tab = action.payload;
      
      // If clicking same tab and not at root, reset to root
      if (state.activeTab === tab) {
        const stackKey = `${tab.toLowerCase()}Stack` as keyof Pick<ExtendedNavigationState, 'homeStack' | 'dashboardStack' | 'settingsStack'>;
        const paramsKey = `${tab.toLowerCase()}Params` as keyof Pick<ExtendedNavigationState, 'homeParams' | 'dashboardParams' | 'settingsParams'>;

        if (state[stackKey].length > 1) {
          state[stackKey] = [tab];
          state[paramsKey] = {};
          // Clear navigation history when resetting stack
          state.navigationHistory = [];
        }
      } else {
        state.activeTab = tab;
      }
      
      // Always show navbar when switching tabs
      state.isNavBarVisible = true;
    },

    // Navigate within a tab stack
    navigateInTab: (state, action: PayloadAction<{
      tab?: TabName;
      screen: string;
      params?: any;
      showNavBar?: boolean;
      replaceCurrentScreen?: boolean; // New option
    }>) => {
      const { 
        tab = state.activeTab, 
        screen, 
        params = {}, 
        showNavBar,
        replaceCurrentScreen = false 
      } = action.payload;
      
      const stackKey = `${tab.toLowerCase()}Stack` as keyof Pick<ExtendedNavigationState, 'homeStack' | 'dashboardStack' | 'settingsStack'>;
      const paramsKey = `${tab.toLowerCase()}Params` as keyof Pick<ExtendedNavigationState, 'homeParams' | 'dashboardParams' | 'settingsParams'>;

      state.activeTab = tab;
      
      if (replaceCurrentScreen && state[stackKey].length > 0) {
        // Replace current screen instead of pushing
        state[stackKey][state[stackKey].length - 1] = screen;
      } else {
        // Push new screen to stack
        state[stackKey] = [...state[stackKey], screen];
      }
      
      state[paramsKey] = { ...state[paramsKey], [screen]: params };
      
      if (showNavBar !== undefined) {
        state.isNavBarVisible = showNavBar;
      }
    },

    // Go back in current tab or cross-tab
    goBack: (state) => {
      // Check if we have cross-tab navigation history
      if (state.navigationHistory.length > 0) {
        // Don't handle cross-tab back here - let useAppNavigation handle it
        return;
      }

      // Handle normal back within same tab
      const tab = state.activeTab;
      const stackKey = `${tab.toLowerCase()}Stack` as keyof Pick<ExtendedNavigationState, 'homeStack' | 'dashboardStack' | 'settingsStack'>;

      if (state[stackKey].length > 1) {
        // Remove the last screen from stack
        state[stackKey] = state[stackKey].slice(0, -1);
        
        // Check if we're now at a root screen after going back
        const rootScreens = ['Home', 'Dashboard', 'Settings'];
        const currentScreen = state[stackKey][state[stackKey].length - 1];
        
        // Show navbar when going back to root screens
        if (rootScreens.includes(currentScreen)) {
          state.isNavBarVisible = true;
        }
      }
    },

    // Reset tab to root
    resetTabToRoot: (state, action: PayloadAction<TabName>) => {
      const tab = action.payload;
      const stackKey = `${tab.toLowerCase()}Stack` as keyof Pick<ExtendedNavigationState, 'homeStack' | 'dashboardStack' | 'settingsStack'>;
      const paramsKey = `${tab.toLowerCase()}Params` as keyof Pick<ExtendedNavigationState, 'homeParams' | 'dashboardParams' | 'settingsParams'>;

      state.activeTab = tab;
      state[stackKey] = [tab];
      state[paramsKey] = {};
      
      // Clear navigation history when resetting
      state.navigationHistory = [];
      
      // Always show navbar when resetting to root
      state.isNavBarVisible = true;
    },

    // Reset all stacks
    resetAllStacks: (state) => {
      state.homeStack = ['Home'];
      state.dashboardStack = ['Dashboard'];
      state.settingsStack = ['Settings'];
      state.homeParams = {};
      state.dashboardParams = {};
      state.settingsParams = {};
      state.activeTab = 'Home';
      state.isNavBarVisible = true;
      state.navigationHistory = []; // Clear navigation history
    },
  },
});

export const {
  toggleNavBar,
  showNavBar,
  hideNavBar,
  setActiveTab,
  navigateInTab,
  goBack,
  resetTabToRoot,
  resetAllStacks,
  pushToNavigationHistory,
  popFromNavigationHistory,
  clearNavigationHistory,
} = navigationSlice.actions;

export default navigationSlice.reducer;