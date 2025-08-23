import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import NavigationService from "../navigation/services/NavigationService";

const SignupScreen: React.FC = () => {
  const handleSignup = () => {
    // After successful signup, return to main with tabs
    NavigationService.returnToMainWithTabs();
  };

  const handleGoToLogin = () => {
    NavigationService.navigateToLogin();
  };

  const handleGoBack = () => {
    NavigationService.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>
      <Text style={styles.subtitle}>Create your new account</Text>

      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={handleGoToLogin}>
        <Text style={styles.buttonText}>Go to Login</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.outlineButton]} onPress={handleGoBack}>
        <Text style={[styles.buttonText, styles.outlineButtonText]}>Back</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#1a1a1a",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 40,
    color: "#666",
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    marginBottom: 15,
    minWidth: 250,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: "#34C759",
  },
  outlineButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#007AFF",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  outlineButtonText: {
    color: "#007AFF",
  },
});

export default SignupScreen;