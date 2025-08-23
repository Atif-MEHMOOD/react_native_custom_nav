import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from 'react-native';
import { useAppNavigation } from '../hooks/useNavigation';
import { tabsConfig } from '../../config/tabsConfig';
import { useAppSelector } from '../store/hooks/redux';

const NavigationBar: React.FC = () => {
  const { isNavBarVisible, activeTab } = useAppSelector((state) => state.navigation);
  const navigation = useAppNavigation();
  const animatedValue = React.useRef(new Animated.Value(isNavBarVisible ? 1 : 0)).current;

  React.useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isNavBarVisible ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isNavBarVisible]);

  if (!isNavBarVisible) {
    return null;
  }

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: animatedValue,
          transform: [
            {
              translateY: animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: [100, 0],
              }),
            },
          ],
        },
      ]}
      pointerEvents={isNavBarVisible ? 'auto' : 'none'}

    >
      
      <View style={styles.navBar}>
        
        {tabsConfig.map((item) => {
          const isFocused = activeTab === item.name;

          return (
            
            <TouchableOpacity
              key={item.name}
              style={[
                styles.navItem,
                isFocused && styles.activeNavItem,
              ]}
              onPress={() => navigation.switchTab(item.name)}
              activeOpacity={0.7}
            >
              <Text style={styles.navIcon}>{item.icon}</Text>
              <Text
                style={[
                  styles.navText,
                  isFocused && styles.activeNavText,
                ]}
              >
                {item.name}
              </Text>
              {isFocused && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  navBar: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 20,
    position: 'relative',
  },
  activeNavItem: {
    backgroundColor: '#007AFF',
  },
  navIcon: {
    fontSize: 18,
    marginBottom: 4,
  },
  navText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#666666',
    textAlign: 'center',
  },
  activeNavText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  activeIndicator: {
    position: 'absolute',
    bottom: 2,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#ffffff',
  },
});

export default NavigationBar;
