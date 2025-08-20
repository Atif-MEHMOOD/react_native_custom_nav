import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import NavigationService from "../navigation/services/NavigationService";
import { useAppNavigation } from "../navigation/hooks/useNavigation";

const DashboardScreen: React.FC = () => {
  const navigation = useAppNavigation();

  const handleGoToDetail = () => {
    // Navigate within tab system (navbar remains visible)
    navigation.navigate('DashboardDetail', { id: '1233f' }, true);
  };

  const handleGoToLogin = () => {
    // Navigate outside tab system (navbar hidden)
    NavigationService.navigateToLogin();
  };

  const handleHideNavBar = () => {
    // Hide navbar for current screen
    navigation.hideNavBar();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Text style={styles.subtitle}>Welcome back!</Text>

      <TouchableOpacity style={styles.button} onPress={handleGoToDetail}>
        <Text style={styles.buttonText}>Go to Details (With NavBar)</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={handleGoToLogin}>
        <Text style={styles.buttonText}>Go to Login (No NavBar)</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.warningButton]} onPress={handleHideNavBar}>
        <Text style={styles.buttonText}>Hide NavBar</Text>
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

export default DashboardScreen;