import React, { useEffect } from "react";
import { View, Text, Image, StyleSheet, Dimensions } from "react-native";
import NavigationService from "../navigation/services/NavigationService";

const { width } = Dimensions.get("window");

const SplashScreen: React.FC = () => {
  useEffect(() => {
    // Timer to navigate to login screen after 3 seconds
    const timer = setTimeout(() => {
      NavigationService.navigateToLogin();
    }, 1500); // 3 seconds delay

    // Cleanup timer if component unmounts
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.centerContent}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.title}>Host A Guest</Text>
      </View>
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#490C8E', // Fallback solid color
    // You can also use a CSS-like gradient if your RN version supports it
    // background: 'linear-gradient(to bottom, #490C8E, #7E18D3)',
  },
  centerContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: width * 0.5,
    height: width * 0.5,
  },
  title: {
    marginTop: 24,
    fontSize: 22,
    fontWeight: "bold",
    color: "#FFFFFF",
    fontFamily: "SFProDisplay",
  },
});