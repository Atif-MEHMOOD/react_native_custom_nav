// import React from "react";
// import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
// import NavigationService from "../navigation/services/NavigationService";
// import { useAppNavigation } from "../navigation/hooks/useNavigation";

// const SettingsScreen: React.FC = () => {
//   const navigation = useAppNavigation();

//   const handleGoToDetail = () => {
//     navigation.navigate('SettingsDetail', { section: 'profile' }, true);
//   };

//   const handleGoToLogin = () => {
//     NavigationService.navigateToLogin();
//   };

//   const handleResetStack = () => {
//     navigation.resetStack('Settings');
//   };

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Settings</Text>
//       <Text style={styles.subtitle}>Manage your preferences</Text>



//       <TouchableOpacity style={styles.button} onPress={handleGoToDetail}>
//         <Text style={styles.buttonText}>Settings Detail</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={handleResetStack}>
//         <Text style={styles.buttonText}>Reset Stack</Text>
//       </TouchableOpacity>

//       <TouchableOpacity style={[styles.button, styles.warningButton]} onPress={handleGoToLogin}>
//         <Text style={styles.buttonText}>Logout</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     backgroundColor: "#f8f9fa",
//     padding: 20,
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: "bold",
//     marginBottom: 10,
//     color: "#1a1a1a",
//   },
//   subtitle: {
//     fontSize: 16,
//     marginBottom: 30,
//     color: "#666",
//   },
//   button: {
//     backgroundColor: "#007AFF",
//     paddingVertical: 14,
//     paddingHorizontal: 24,
//     borderRadius: 8,
//     marginBottom: 10,
//     minWidth: 200,
//     alignItems: 'center',
//   },
//   secondaryButton: {
//     backgroundColor: "#34C759",
//   },
//   warningButton: {
//     backgroundColor: "#FF3B30",
//   },
//   buttonText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "600",
//   },
// });

// export default SettingsScreen;

import React from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView,
  Alert 
} from "react-native";
import NavigationService from "../navigation/services/NavigationService";
import { useAppNavigation } from "../navigation/hooks/useNavigation";
import { useAppSelector } from "../navigation/store/hooks/redux";

const SettingsScreen: React.FC = () => {
  const navigation = useAppNavigation();
  const navigationState = useAppSelector((state) => state.navigation);

  const handleGoToDetail = () => {
    navigation.navigate('SettingsDetail', { section: 'profile' }, true);
  };

  const handleGoToAbout = () => {
    navigation.navigate('About', { version: '1.0.0' }, true);
  };

  const handleGoToLogin = () => {
    NavigationService.navigateToLogin();
  };

  const handleResetStack = () => {
    Alert.alert(
      "Reset Stack",
      "This will reset the Settings tab stack to root. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Reset", 
          style: "destructive",
          onPress: () => navigation.resetStack('Settings')
        }
      ]
    );
  };

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      Alert.alert("Info", "Can't go back - already at root screen");
    }
  };

  const handleSwitchToHome = () => {
    navigation.switchTab('Home');
  };

  const handleSwitchToDashboard = () => {
    navigation.switchTab('Dashboard');
  };

  const getCurrentStackInfo = () => {
    const currentScreen = navigation.getCurrentScreen();
    const canGoBack = navigation.canGoBack();
    
    return {
      currentScreen,
      canGoBack,
      stackDepth: navigationState.settingsStack.length,
      fullStack: navigationState.settingsStack,
    };
  };

  const stackInfo = getCurrentStackInfo();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Manage your preferences & test navigation</Text>
      </View>

      {/* Stack Information Panel */}
      <View style={styles.infoPanel}>
        <Text style={styles.infoPanelTitle}>📊 Navigation Stack Info</Text>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Active Tab:</Text>
          <Text style={styles.infoValue}>{navigationState.activeTab}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Current Screen:</Text>
          <Text style={styles.infoValue}>{stackInfo.currentScreen}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Stack Depth:</Text>
          <Text style={styles.infoValue}>{stackInfo.stackDepth}</Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Can Go Back:</Text>
          <Text style={[styles.infoValue, { color: stackInfo.canGoBack ? '#34C759' : '#FF3B30' }]}>
            {stackInfo.canGoBack ? 'Yes' : 'No'}
          </Text>
        </View>
        
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>NavBar Visible:</Text>
          <Text style={[styles.infoValue, { color: navigationState.isNavBarVisible ? '#34C759' : '#FF3B30' }]}>
            {navigationState.isNavBarVisible ? 'Yes' : 'No'}
          </Text>
        </View>

        <View style={styles.stackContainer}>
          <Text style={styles.infoLabel}>Full Settings Stack:</Text>
          {stackInfo.fullStack.map((screen, index) => (
            <View key={index} style={styles.stackItem}>
              <Text style={[
                styles.stackItemText,
                index === stackInfo.fullStack.length - 1 && styles.activeStackItem
              ]}>
                {index + 1}. {screen} {index === stackInfo.fullStack.length - 1 ? '← Current' : ''}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Navigation Buttons */}
      <View style={styles.buttonSection}>
        <Text style={styles.sectionTitle}>🧭 Within Settings Tab</Text>
        
        <TouchableOpacity style={styles.button} onPress={handleGoToDetail}>
          <Text style={styles.buttonText}>Go to Settings Detail</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={handleGoToAbout}>
          <Text style={styles.buttonText}>Go to About Screen</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.backButton, !stackInfo.canGoBack && styles.disabledButton]} 
          onPress={handleGoBack}
          disabled={!stackInfo.canGoBack}
        >
          <Text style={[styles.buttonText, !stackInfo.canGoBack && styles.disabledButtonText]}>
            Go Back {stackInfo.canGoBack ? '' : '(Disabled)'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonSection}>
        <Text style={styles.sectionTitle}>🔄 Tab Switching</Text>
        
        <TouchableOpacity style={[styles.button, styles.tabButton]} onPress={handleSwitchToHome}>
          <Text style={styles.buttonText}>Switch to Home Tab</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.tabButton]} onPress={handleSwitchToDashboard}>
          <Text style={styles.buttonText}>Switch to Dashboard Tab</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.buttonSection}>
        <Text style={styles.sectionTitle}>⚙️ Stack Management</Text>
        
        <TouchableOpacity style={[styles.button, styles.warningButton]} onPress={handleResetStack}>
          <Text style={styles.buttonText}>Reset Settings Stack</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.dangerButton]} onPress={handleGoToLogin}>
          <Text style={styles.buttonText}>Logout (Exit Tab System)</Text>
        </TouchableOpacity>
      </View>

      {/* Instructions */}
      <View style={styles.instructionsPanel}>
        <Text style={styles.instructionTitle}>🔍 Testing Instructions:</Text>
        <Text style={styles.instructionText}>
          1. Navigate to different screens and observe stack changes{'\n'}
          2. Switch tabs and return to see if state persists{'\n'}
          3. Test back navigation and stack depth{'\n'}
          4. Try resetting the stack to see it return to root{'\n'}
          5. Use logout to exit the tab navigation system
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 120, // Extra space for bottom tab bar
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 5,
    color: "#1a1a1a",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  
  // Info Panel Styles
  infoPanel: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  infoPanelTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#1a1a1a",
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 4,
  },
  infoLabel: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  infoValue: {
    fontSize: 14,
    color: "#1a1a1a",
    fontWeight: "600",
  },
  stackContainer: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  stackItem: {
    paddingVertical: 2,
  },
  stackItemText: {
    fontSize: 13,
    color: "#666",
  },
  activeStackItem: {
    color: "#007AFF",
    fontWeight: "600",
  },

  // Button Section Styles
  buttonSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    color: "#1a1a1a",
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginBottom: 8,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: "#34C759",
  },
  backButton: {
    backgroundColor: "#6C757D",
  },
  tabButton: {
    backgroundColor: "#17A2B8",
  },
  warningButton: {
    backgroundColor: "#FFC107",
  },
  dangerButton: {
    backgroundColor: "#FF3B30",
  },
  disabledButton: {
    backgroundColor: "#E9ECEF",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  disabledButtonText: {
    color: "#6C757D",
  },

  // Instructions Panel
  instructionsPanel: {
    backgroundColor: "#E3F2FD",
    borderRadius: 12,
    padding: 16,
    marginTop: 10,
  },
  instructionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#1565C0",
  },
  instructionText: {
    fontSize: 14,
    color: "#1976D2",
    lineHeight: 20,
  },
});

export default SettingsScreen