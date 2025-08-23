import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackNavigationOptions } from '@react-navigation/native-stack';

// Import screens

import { RootStackParamList } from './types/navigation';
import { navigationRef } from './services/NavigationService';
import MainContainer from './component/mainContainter';
import LoginScreen from '../screens/login';
import SignupScreen from '../screens/SIGNUP';
import SplashScreen from '../screens/splash';

// Stack navigator
const RootStack = createNativeStackNavigator<RootStackParamList>();

// Screen options
const screenOptions: NativeStackNavigationOptions = {
  headerShown: false,
  animation: 'slide_from_right',
  animationDuration: 300,
};

// Root Navigator
const RootNavigator: React.FC = () => {
  return (
    <NavigationContainer ref={navigationRef}>
      <RootStack.Navigator
        initialRouteName="SplashScreen"
        screenOptions={screenOptions}
      >
         <RootStack.Screen 
          name="SplashScreen" 
          component={SplashScreen}
        />
        <RootStack.Screen 
          name="Main" 
          component={MainContainer}
        />
        <RootStack.Screen 
          name="Login" 
          component={LoginScreen}
        />
        
        <RootStack.Screen 
          name="Signup" 
          component={SignupScreen}
        />
   

      </RootStack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
