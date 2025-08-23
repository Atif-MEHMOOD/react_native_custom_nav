import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackNavigationOptions } from '@react-navigation/native-stack';

// Import screens

import { RootStackParamList } from './types/navigation';
import { navigationRef } from './services/NavigationService';
import MainContainer from './component/mainContainter';
import LoginScreen from '../login';
import SignupScreen from '../SIGNUP';
import HomeDetailScreen from '../screens/homedetail';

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
        initialRouteName="Main"
        screenOptions={screenOptions}
      >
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
