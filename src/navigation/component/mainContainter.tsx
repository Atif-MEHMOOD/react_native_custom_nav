import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useAppNavigation } from '../hooks/useNavigation';
import ScreenRenderer from './ScreenRenderer';
import ScreenWrapper from './screenWraper';

const MainContainer: React.FC = () => {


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