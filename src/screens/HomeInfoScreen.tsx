// screens/HomeInfoScreen.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

interface InfoCardProps {
  title: string;
  description: string;
  onPress?: () => void;
}

const InfoCard: React.FC<InfoCardProps> = ({ title, description, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardDesc}>{description}</Text>
    </TouchableOpacity>
  );
};

const HomeInfoScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <Text style={styles.header}>Home Information</Text>

      {/* Info Cards */}
      <InfoCard
        title="Profile"
        description="View and edit your personal details"
        onPress={() => navigation.navigate("Profile" as never)}
      />
      <InfoCard
        title="Settings"
        description="Customize your preferences"
        onPress={() => navigation.navigate("Settings" as never)}
      />
      <InfoCard
        title="Notifications"
        description="Check recent updates"
        onPress={() => navigation.navigate("Notifications" as never)}
      />

      {/* More cards to make it scrollable */}
      <InfoCard
        title="Help & Support"
        description="Get assistance and find FAQs"
        onPress={() => navigation.navigate("Help" as never)}
      />
      <InfoCard
        title="Privacy Policy"
        description="Learn how we protect your data"
        onPress={() => navigation.navigate("Privacy" as never)}
      />
      <InfoCard
        title="Terms & Conditions"
        description="Understand the rules and policies"
        onPress={() => navigation.navigate("Terms" as never)}
      />
      <InfoCard
        title="About Us"
        description="Know more about our app and mission"
        onPress={() => navigation.navigate("About" as never)}
      />
      <InfoCard
        title="Feedback"
        description="Share your thoughts and suggestions"
        onPress={() => navigation.navigate("Feedback" as never)}
      />
      <InfoCard
        title="App Updates"
        description="Check the latest version and changelog"
        onPress={() => navigation.navigate("Updates" as never)}
      />
      <InfoCard
        title="Logout"
        description="Sign out from your account"
        onPress={() => navigation.navigate("Login" as never)}
      />

      {/* Footer padding */}
      <View style={{ height: 60 }} />
    </ScrollView>
  );
};

export default HomeInfoScreen;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#f9f9f9",
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#222",
  },
  cardDesc: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },
});
