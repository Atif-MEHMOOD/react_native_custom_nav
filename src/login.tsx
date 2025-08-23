
import React, { FC, useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "./store";
import { loginUser, clearError } from "./auth/authSlice";

const LoginScreen: FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, loginData } = useSelector(
    (state: RootState) => state.auth
  );

  // ✅ Clear error when component unmounts or when user starts typing
  useEffect(() => {
    return () => {
      if (error) {
        dispatch(clearError());
      }
    };
  }, [error, dispatch]);

  // ✅ Clear error when user starts typing
  const handleEmailChange = (text: string) => {
    setEmail(text);
    if (error) {
      dispatch(clearError());
    }
  };

  const handlePasswordChange = (text: string) => {
    setPassword(text);
    if (error) {
      dispatch(clearError());
    }
  };

  const handleLogin = () => {
    // ✅ Basic validation
    if (!email.trim()) {
      Alert.alert("Validation Error", "Please enter your email");
      return;
    }
    
    if (!password.trim()) {
      Alert.alert("Validation Error", "Please enter your password");
      return;
    }

    // ✅ Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Validation Error", "Please enter a valid email address");
      return;
    }

    dispatch(loginUser({ email: email.trim(), password }));
  };

  // ✅ Handle success case
  useEffect(() => {
    if (loginData && loginData.status === true) {
      Alert.alert(
        "Success", 
        loginData.msg || "Login successful!",
        [
          {
            text: "OK",
            onPress: () => {
              // Navigate to next screen or perform success action
              console.log("User logged in successfully");
            }
          }
        ]
      );
    }
  }, [loginData]);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Login</Text>

        <TextInput
          style={[styles.input, error && styles.inputError]}
          placeholder="Email"
          value={email}
          autoCapitalize="none"
          keyboardType="email-address"
          onChangeText={handleEmailChange}
          editable={!loading}
        />
        
        <TextInput
          style={[styles.input, error && styles.inputError]}
          placeholder="Password"
          value={password}
          secureTextEntry
          onChangeText={handlePasswordChange}
          editable={!loading}
        />

        {/* ✅ Enhanced error display with debug info */}
        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.error}>{error}</Text>
            <Text style={styles.debugText}>loginData.msg</Text>
          </View>
        )}

        {/* ✅ Debug: Always show error state */}
        <View style={styles.debugContainer}>
          <Text style={styles.debugText}>
            Error State: {error ? `"${error}"` : "null"}
          </Text>
          <Text style={styles.debugText}>
            Loading: {loading ? "true" : "false"}
          </Text>
        </View>

        {/* ✅ Show success message */}
        {loginData && loginData.status === true && (
          <View style={styles.successContainer}>
            <Text style={styles.success}>
              {loginData.msg || "Logged in successfully!"}
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={[
            styles.button, 
            loading && styles.buttonDisabled,
            (!email.trim() || !password.trim()) && styles.buttonDisabled
          ]}
          onPress={handleLogin}
          disabled={loading || !email.trim() || !password.trim()}
        >
          {loading ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <Text style={styles.buttonText}>Login</Text>
          )}
        </TouchableOpacity>

        {/* ✅ Clear error button (optional) */}
        {error && (
          <TouchableOpacity
            style={styles.clearErrorButton}
            onPress={() => dispatch(clearError())}
          >
            <Text style={styles.clearErrorText}>Dismiss</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* ✅ Show user info after successful login */}
      {loginData?.status === true && loginData?.data && (
        <View style={styles.dataContainer}>
          <Text style={styles.dataTitle}>User Info</Text>
          <View style={styles.dataSection}>
            <Text style={styles.dataText}>
              Email: {loginData.data.email}
            </Text>
            {loginData.data.user_id && (
              <Text style={styles.dataText}>
                User ID: {loginData.data.user_id}
              </Text>
            )}
            {loginData.data.fname && (
              <Text style={styles.dataText}>
                Name: {loginData.data.fname}
              </Text>
            )}
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  formContainer: {
    padding: 20,
    backgroundColor: "white",
    margin: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#fafafa",
    fontSize: 16,
  },
  inputError: {
    borderColor: "#ff4444",
    backgroundColor: "#fff5f5",
  },
  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
    minHeight: 50,
    justifyContent: "center",
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  errorContainer: {
    backgroundColor: "#fff5f5",
    borderColor: "#ff4444",
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  error: {
    color: "#cc0000",
    textAlign: "center",
    fontSize: 14,
    fontWeight: "500",
  },
  successContainer: {
    backgroundColor: "#f0fff4",
    borderColor: "#28a745",
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  success: {
    color: "#155724",
    textAlign: "center",
    fontSize: 14,
    fontWeight: "500",
  },
  clearErrorButton: {
    alignItems: "center",
    marginTop: 8,
  },
  clearErrorText: {
    color: "#666",
    fontSize: 14,
    textDecorationLine: "underline",
  },
  debugContainer: {
    backgroundColor: "#f8f9fa",
    borderColor: "#6c757d",
    borderWidth: 1,
    borderRadius: 4,
    padding: 8,
    marginBottom: 8,
  },
  debugText: {
    fontSize: 12,
    color: "#6c757d",
    fontFamily: "monospace",
  },
  dataContainer: {
    margin: 16,
  },
  dataTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#333",
    textAlign: "center",
  },
  dataSection: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  dataText: {
    fontSize: 14,
    color: "#555",
    marginBottom: 4,
    lineHeight: 20,
  },
});