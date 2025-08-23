import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import NavigationService from "../navigation/services/NavigationService";
import { useAppNavigation } from "../navigation/hooks/useNavigation";

const HomeScreen: React.FC = () => {
  const navigation = useAppNavigation();

  const handleGoToDetail = () => {
    // Navigate within tab system
navigation.navigate( 'homedetail', { id: '123', title: 'Sample Detail' }, true);

  };

  const handleNavigateToSettings = () => {
    // Switch to different tab


  //  navigation.navigate('HomeInfo', {  }, true);


  };

  const handleGoToLogin = () => {
    // Navigate outside tab system (hides navbar)
    NavigationService.navigateToLogin();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.subtitle}>Welcome to your app!</Text>

      <TouchableOpacity style={styles.button} onPress={handleGoToDetail}>
        <Text style={styles.buttonText}>Go to Home Detail</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={handleNavigateToSettings}>
        <Text style={styles.buttonText}>Switch to Settings</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.warningButton]} onPress={handleGoToLogin}>
        <Text style={styles.buttonText}>Go to Login</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#1a1a1a",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    color: "#666",
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginBottom: 10,
    minWidth: 200,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: "#34C759",
  },
  warningButton: {
    backgroundColor: "#FF3B30",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default HomeScreen;