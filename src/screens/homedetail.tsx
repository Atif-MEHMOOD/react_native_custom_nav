import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useAppNavigation } from "../navigation/hooks/useNavigation";

interface HomeDetailScreenProps {
  route: {
    params: {
      id?: string;
      title?: string;
    };
  };
}

const HomeDetailScreen: React.FC<HomeDetailScreenProps> = ({ route }) => {
  const navigation = useAppNavigation();
  const { id, title } = route.params || {};

  const handleGoBack = () => {
    navigation.goBack();
  };

  const handleNavigateToProfile = () => {
        navigation.navigate('DashboardDetail', { id: '1233f' }, true);

  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Detail</Text>
      <Text style={styles.subtitle}>ID: {id || 'No ID'}</Text>
      <Text style={styles.subtitle}>Title: {title || 'No Title'}</Text>

      <TouchableOpacity style={styles.button} onPress={handleGoBack}>
        <Text style={styles.buttonText}>Go Back</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.secondaryButton]} onPress={handleNavigateToProfile}>
        <Text style={styles.buttonText}>Go to Profile</Text>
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
    marginBottom: 15,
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

export default HomeDetailScreen;