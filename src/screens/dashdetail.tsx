import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useAppNavigation } from "../navigation/hooks/useNavigation";

interface DashboardDetailScreenProps {
  route: {
    params: {
      id?: string;
    };
  };
}

const DashboardDetailScreen: React.FC<DashboardDetailScreenProps> = ({ route }) => {
  const navigation = useAppNavigation();
  const { id } = route.params || {};

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleNavigateToAnalytics = () => {
    navigation.navigate('Analytics', {}, true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard Detail</Text>
      <Text style={styles.subtitle}>ID: {id || 'No ID'}</Text>

      <TouchableOpacity style={styles.button} onPress={handleGoBack}>
        <Text style={styles.buttonText}>Go Back</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={handleNavigateToAnalytics}>
        <Text style={styles.buttonText}>Go to Analytics</Text>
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
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default DashboardDetailScreen;