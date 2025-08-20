import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useAppNavigation } from '../hooks/useNavigation';
import ScreenRenderer from './ScreenRenderer';
import ScreenWrapper from './screenWraper';

const MainContainer: React.FC = () => {
  const navigation = useAppNavigation();

  // Remove the automatic showNavBar call
  // The navbar visibility should be controlled by individual navigation actions
  // useFocusEffect(
  //   React.useCallback(() => {
  //     navigation.showNavBar(); // This was overriding navbar visibility settings
  //     return () => {
  //       // Optional cleanup
  //     };
  //   }, [navigation])
  // );

  return (
    <ScreenWrapper backgroundColor="#f8f9fa">
      <ScreenRenderer />
    </ScreenWrapper>
  );
};

export default MainContainer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});