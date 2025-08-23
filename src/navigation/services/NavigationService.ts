import { 
  createNavigationContainerRef, 
  StackActions, 
  CommonActions,
  NavigationAction 
} from '@react-navigation/native';
import { RootStackParamList } from '../types/navigation';

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

class NavigationService {
  navigate(name: keyof RootStackParamList, params?: any) {
    if (navigationRef.isReady()) {
      (navigationRef as any).navigate(name, params);
    }
  }
  

  goBack(): void {
    if (navigationRef.isReady() && navigationRef.canGoBack()) {
      navigationRef.goBack();
    }
  }

  reset(routeName: keyof RootStackParamList, params?: any): void {
    if (navigationRef.isReady()) {
      navigationRef.dispatch(
        CommonActions.reset({
          index: 0,
          routes: [{ name: routeName, params }],
        })
      );
    }
  }

  replace<T extends keyof RootStackParamList>(
    name: T,
    params?: RootStackParamList[T]
  ): void {
    if (navigationRef.isReady()) {
      navigationRef.dispatch(StackActions.replace(name, params));
    }
  }

  push<T extends keyof RootStackParamList>(
    name: T,
    params?: RootStackParamList[T]
  ): void {
    if (navigationRef.isReady()) {
      navigationRef.dispatch(StackActions.push(name, params));
    }
  }

  pop(count: number = 1): void {
    if (navigationRef.isReady()) {
      navigationRef.dispatch(StackActions.pop(count));
    }
  }

  popToTop(): void {
    if (navigationRef.isReady()) {
      navigationRef.dispatch(StackActions.popToTop());
    }
  }

  getCurrentRoute() {
    if (navigationRef.isReady()) {
      return navigationRef.getCurrentRoute();
    }
    return null;
  }

  getCurrentRouteName(): string | undefined {
    if (navigationRef.isReady()) {
      return navigationRef.getCurrentRoute()?.name;
    }
    return undefined;
  }

  canGoBack(): boolean {
    if (navigationRef.isReady()) {
      return navigationRef.canGoBack();
    }
    return false;
  }

  dispatch(action: NavigationAction): void {
    if (navigationRef.isReady()) {
      navigationRef.dispatch(action);
    }
  }

  // Navigate to login (outside tab system)
  navigateToLogin(): void {
    this.navigate('Login');
  }

  // Navigate to signup (outside tab system)
  navigateToSignup(): void {
    this.navigate('Signup');
  }

  // Return to main with tab navigation visible
  returnToMainWithTabs(): void {
    this.reset('Main');
  }

  // Navigate to main and hide tabs
  navigateToMainWithoutTabs(): void {
    this.navigate('Main');
  }
}

export default new NavigationService();