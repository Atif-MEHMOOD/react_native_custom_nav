
// import React, { FC, useState, useEffect } from "react";
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ActivityIndicator,
//   StyleSheet,
//   ScrollView,
//   Alert,
// } from "react-native";
// import { useDispatch, useSelector } from "react-redux";
// import { AppDispatch, RootState } from "../store";
// import { loginUser, clearError } from "../slice/auth/authSlice";

// const LoginScreen: FC = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const dispatch = useDispatch<AppDispatch>();
//   const { loading, error, loginData } = useSelector(
//     (state: RootState) => state.auth
//   );

//   useEffect(() => {
//     return () => {
//       if (error) {
//         dispatch(clearError());
//       }
//     };
//   }, [error, dispatch]);

//   // ✅ Clear error when user starts typing
//   const handleEmailChange = (text: string) => {
//     setEmail(text);
//     if (error) {
//       dispatch(clearError());
//     }
//   };

//   const handlePasswordChange = (text: string) => {
//     setPassword(text);
//     if (error) {
//       dispatch(clearError());
//     }
//   };

//   const handleLogin = () => {
//     // ✅ Basic validation
//     if (!email.trim()) {
//       Alert.alert("Validation Error", "Please enter your email");
//       return;
//     }
    
//     if (!password.trim()) {
//       Alert.alert("Validation Error", "Please enter your password");
//       return;
//     }

//     // ✅ Email format validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       Alert.alert("Validation Error", "Please enter a valid email address");
//       return;
//     }

//     dispatch(loginUser({ email: email.trim(), password }));
//   };

//   // ✅ Handle success case
//   useEffect(() => {
//     if (loginData && loginData.status === true) {
//       Alert.alert(
//         "Success", 
//         loginData.msg || "Login successful!",
//         [
//           {
//             text: "OK",
//             onPress: () => {
//               // Navigate to next screen or perform success action
//               console.log("User logged in successfully");
//             }
//           }
//         ]
//       );
//     }
//   }, [loginData]);

//   return (
//     <ScrollView style={styles.container}>
//       <View style={styles.formContainer}>
//         <Text style={styles.title}>Login</Text>

//         <TextInput
//           style={[styles.input, error && styles.inputError]}
//           placeholder="Email"
//           value={email}
//           autoCapitalize="none"
//           keyboardType="email-address"
//           onChangeText={handleEmailChange}
//           editable={!loading}
//         />
        
//         <TextInput
//           style={[styles.input, error && styles.inputError]}
//           placeholder="Password"
//           value={password}
//           secureTextEntry
//           onChangeText={handlePasswordChange}
//           editable={!loading}
//         />

//         {/* ✅ Enhanced error display with debug info */}
//         {error && (
//           <View style={styles.errorContainer}>
//             <Text style={styles.error}>{error}</Text>
//             <Text style={styles.debugText}>loginData.msg</Text>
//           </View>
//         )}

//         {/* ✅ Debug: Always show error state */}
//         <View style={styles.debugContainer}>
//           <Text style={styles.debugText}>
//             Error State: {error ? `"${error}"` : "null"}
//           </Text>
//           <Text style={styles.debugText}>
//             Loading: {loading ? "true" : "false"}
//           </Text>
//         </View>

//         {/* ✅ Show success message */}
//         {loginData && loginData.status === true && (
//           <View style={styles.successContainer}>
//             <Text style={styles.success}>
//               {loginData.msg || "Logged in successfully!"}
//             </Text>
//           </View>
//         )}

//         <TouchableOpacity
//           style={[
//             styles.button, 
//             loading && styles.buttonDisabled,
//             (!email.trim() || !password.trim()) && styles.buttonDisabled
//           ]}
//           onPress={handleLogin}
//           disabled={loading || !email.trim() || !password.trim()}
//         >
//           {loading ? (
//             <ActivityIndicator color="#fff" size="small" />
//           ) : (
//             <Text style={styles.buttonText}>Login</Text>
//           )}
//         </TouchableOpacity>

//         {/* ✅ Clear error button (optional) */}
//         {error && (
//           <TouchableOpacity
//             style={styles.clearErrorButton}
//             onPress={() => dispatch(clearError())}
//           >
//             <Text style={styles.clearErrorText}>Dismiss</Text>
//           </TouchableOpacity>
//         )}
//       </View>

//       {/* ✅ Show user info after successful login */}
//       {loginData?.status === true && loginData?.data && (
//         <View style={styles.dataContainer}>
//           <Text style={styles.dataTitle}>User Info</Text>
//           <View style={styles.dataSection}>
//             <Text style={styles.dataText}>
//               Email: {loginData.data.email}
//             </Text>
//             {loginData.data.user_id && (
//               <Text style={styles.dataText}>
//                 User ID: {loginData.data.user_id}
//               </Text>
//             )}
//             {loginData.data.fname && (
//               <Text style={styles.dataText}>
//                 Name: {loginData.data.fname}
//               </Text>
//             )}
//           </View>
//         </View>
//       )}
//     </ScrollView>
//   );
// };

// export default LoginScreen;

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f5f5f5",
//   },
//   formContainer: {
//     padding: 20,
//     backgroundColor: "white",
//     margin: 16,
//     borderRadius: 12,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 3,
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginBottom: 20,
//     color: "#333",
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: "#ccc",
//     borderRadius: 8,
//     padding: 12,
//     marginBottom: 12,
//     backgroundColor: "#fafafa",
//     fontSize: 16,
//   },
//   inputError: {
//     borderColor: "#ff4444",
//     backgroundColor: "#fff5f5",
//   },
//   button: {
//     backgroundColor: "#007bff",
//     padding: 15,
//     borderRadius: 8,
//     alignItems: "center",
//     marginTop: 10,
//     minHeight: 50,
//     justifyContent: "center",
//   },
//   buttonDisabled: {
//     backgroundColor: "#ccc",
//     opacity: 0.7,
//   },
//   buttonText: {
//     color: "#fff",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
//   errorContainer: {
//     backgroundColor: "#fff5f5",
//     borderColor: "#ff4444",
//     borderWidth: 1,
//     borderRadius: 8,
//     padding: 12,
//     marginBottom: 12,
//   },
//   error: {
//     color: "#cc0000",
//     textAlign: "center",
//     fontSize: 14,
//     fontWeight: "500",
//   },
//   successContainer: {
//     backgroundColor: "#f0fff4",
//     borderColor: "#28a745",
//     borderWidth: 1,
//     borderRadius: 8,
//     padding: 12,
//     marginBottom: 12,
//   },
//   success: {
//     color: "#155724",
//     textAlign: "center",
//     fontSize: 14,
//     fontWeight: "500",
//   },
//   clearErrorButton: {
//     alignItems: "center",
//     marginTop: 8,
//   },
//   clearErrorText: {
//     color: "#666",
//     fontSize: 14,
//     textDecorationLine: "underline",
//   },
//   debugContainer: {
//     backgroundColor: "#f8f9fa",
//     borderColor: "#6c757d",
//     borderWidth: 1,
//     borderRadius: 4,
//     padding: 8,
//     marginBottom: 8,
//   },
//   debugText: {
//     fontSize: 12,
//     color: "#6c757d",
//     fontFamily: "monospace",
//   },
//   dataContainer: {
//     margin: 16,
//   },
//   dataTitle: {
//     fontSize: 22,
//     fontWeight: "bold",
//     marginBottom: 12,
//     color: "#333",
//     textAlign: "center",
//   },
//   dataSection: {
//     backgroundColor: "white",
//     padding: 16,
//     borderRadius: 8,
//     marginBottom: 12,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3,
//     elevation: 2,
//   },
//   dataText: {
//     fontSize: 14,
//     color: "#555",
//     marginBottom: 4,
//     lineHeight: 20,
//   },
// });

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
  SafeAreaView,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store";
import { loginUser, clearError } from "../slice/auth/authSlice";
import NavigationService from "../navigation/services/NavigationService";

type LoginScreenNavigationProp = {
  navigate: (screen: string) => void;
};

const LoginScreen: FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch<AppDispatch>();
  const navigation = NavigationService;
  const { loading, error, loginData, } = useSelector(
    (state: RootState) => state.auth
  );

  useEffect(() => {
    return () => {
      if (error) {
        dispatch(clearError());
      }
    };
  }, [error, dispatch]);

  // Navigate to home screen on successful login
  useEffect(() => {
    if (loginData && loginData.status === true) {
      Alert.alert(
        "Success", 
        loginData.msg || "Login successful!",
        [
          {
            text: "OK",
            onPress: () => {
          navigation.navigateToMain();
            }
          }
        ]
      );
    }
  }, [loginData, navigation]);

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
    if (!email.trim()) {
      Alert.alert("Validation Error", "Please enter your email");
      return;
    }
    
    if (!password.trim()) {
      Alert.alert("Validation Error", "Please enter your password");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Validation Error", "Please enter a valid email address");
      return;
    }

    dispatch(loginUser({ email: email.trim(), password }));
  };

  const navigateToSignup = () => {
    navigation.navigate("Signup");
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to your account</Text>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={[styles.input, error && styles.inputError]}
              placeholder="Enter your email"
              value={email}
              autoCapitalize="none"
              keyboardType="email-address"
              onChangeText={handleEmailChange}
              editable={!loading}
              placeholderTextColor="#999"
            />
          </View>
          
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                style={[styles.passwordInput, error && styles.inputError]}
                placeholder="Enter your password"
                value={password}
                secureTextEntry={!showPassword}
                onChangeText={handlePasswordChange}
                editable={!loading}
                placeholderTextColor="#999"
              />
              <TouchableOpacity
                onPress={togglePasswordVisibility}
                style={styles.eyeButton}
              >
                <Text style={styles.eyeText}>{showPassword ? "👁️" : "👁️‍🗨️"}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {error && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          <TouchableOpacity
            style={[
              styles.loginButton, 
              loading && styles.buttonDisabled,
              (!email.trim() || !password.trim()) && styles.buttonDisabled
            ]}
            onPress={handleLogin}
            disabled={loading || !email.trim() || !password.trim()}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.loginButtonText}>Sign In</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.forgotPasswordButton}>
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.dividerContainer}>
          <View style={styles.divider} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.divider} />
        </View>

        <View style={styles.signupContainer}>
          <Text style={styles.signupText}>Don't have an account?</Text>
          <TouchableOpacity onPress={navigateToSignup}>
            <Text style={styles.signupLink}>Create Account</Text>
          </TouchableOpacity>
        </View>

        {/* Show user info after successful login - remove if not needed */}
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
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
  },
  headerContainer: {
    marginBottom: 40,
    alignItems: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    fontWeight: "400",
  },
  formContainer: {
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#e1e5e9",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: "#333",
  },
  inputError: {
    borderColor: "#ff4757",
    backgroundColor: "#fff5f5",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#e1e5e9",
    borderRadius: 12,
  },
  passwordInput: {
    flex: 1,
    padding: 16,
    fontSize: 16,
    color: "#333",
  },
  eyeButton: {
    padding: 16,
  },
  eyeText: {
    fontSize: 16,
  },
  errorContainer: {
    backgroundColor: "#fff5f5",
    borderColor: "#ff4757",
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    color: "#ff4757",
    textAlign: "center",
    fontSize: 14,
    fontWeight: "500",
  },
  loginButton: {
    backgroundColor: "#2f3542",
    borderRadius: 12,
    padding: 18,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#2f3542",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonDisabled: {
    backgroundColor: "#a4b0be",
    shadowOpacity: 0,
    elevation: 0,
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  forgotPasswordButton: {
    alignItems: "center",
    marginTop: 16,
  },
  forgotPasswordText: {
    color: "#57606f",
    fontSize: 14,
    fontWeight: "500",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 30,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#e1e5e9",
  },
  dividerText: {
    marginHorizontal: 16,
    color: "#a4b0be",
    fontSize: 14,
    fontWeight: "500",
  },
  signupContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
  },
  signupText: {
    color: "#666",
    fontSize: 14,
    marginRight: 4,
  },
  signupLink: {
    color: "#2f3542",
    fontSize: 14,
    fontWeight: "700",
  },
  // Keep your existing data display styles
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