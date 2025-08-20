import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppSelector } from '../../navigation/store/hooks/redux';
import NavigationBar from './NavigationBar';

interface ScreenWrapperProps {
  children: React.ReactNode;
  backgroundColor?: string;
}

const ScreenWrapper: React.FC<ScreenWrapperProps> = ({ 
  children, 
  backgroundColor = '#ffffff' 
}) => {
  const isNavBarVisible = useAppSelector((state) => state.navigation.isNavBarVisible);

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <SafeAreaView style={styles.content}>
        {children}
      </SafeAreaView>
      {isNavBarVisible && <NavigationBar />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});

export default ScreenWrapper;