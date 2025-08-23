
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import ApiClient from "../../apiServices/ApiClient";
import AsyncStorage from '@react-native-async-storage/async-storage';

import { LoginResponse } from "./model/User";

interface AuthState {
  loading: boolean;
  error: string | null;
  loginData: LoginResponse | null;
}

const initialState: AuthState = {
  loading: false,
  error: null,
  loginData: null,
};

// ✅ Updated login thunk to handle API status and messages
export const loginUser = createAsyncThunk<
  LoginResponse,
  { email: string; password: string },
  { rejectValue: string }
>(
  "/auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);

      const res = await ApiClient.login(
        "/authentication/personal_login",
        formData
      );
      

      console.log("Login API Response:", res.msg);
      
      // ✅ Check if API response has status false
      // ✅ Check if API response has status false
    if (res.status=== false) {
      console.log(res.msg || "Forget password failed")
      return rejectWithValue(res.msg || "Forget password failed");
    }
const loginData = res.data as LoginResponse;
if (loginData && loginData.data.access_code) {
  await AsyncStorage.setItem("access_code", loginData.data.access_code);
  console.log("Access token stored successfully");
}
      return res.data as LoginResponse;
    } catch (error: any) {
      // ✅ Handle network errors or other exceptions
      console.log("Login Error:", error);
      
      // Try to extract message from error response
      if (error.response && error.response.data) {
        const errorMessage = error.response.data.message || "Login failed";
        return rejectWithValue(errorMessage);
      }
      
      return rejectWithValue("Network error occurred");
    }
  }
);

// ✅ Updated signup thunk with better error handling
export const signupUser = createAsyncThunk<
  any,
  { email: string; password: string; name: string },
  { rejectValue: string }
>("auth/signupUser", async (data, { rejectWithValue }) => {
  try {
    const res = await ApiClient.signup("/auth/signup", data);
    console.log("Signup API Response:", res.data);
    
    // ✅ Check if API response has status false
     // ✅ Check if API response has status false
    // if (res.data && res.success=== false) {
    //   return rejectWithValue(res.message || "Forget password failed");
    // }
    
    return res.data;
  } catch (error: any) {
    console.log("Signup Error:", error);
    
    if (error.response && error.response.data) {
      const errorMessage = error.response.data.message || "Signup failed";
      return rejectWithValue(error);
    }
    
    return rejectWithValue("Network error occurred");
  }
});

// ✅ Updated forget password thunk with better error handling
export const forgetPassword = createAsyncThunk<
  any,
  { email: string },
  { rejectValue: string }
>("auth/forgetPassword", async (data, { rejectWithValue }) => {
  try {
    const res = await ApiClient.forgetPassword(
      "/auth/forgot-password",
      data
    );
    console.log("Forget Password API Response:", res.data);
    
    // ✅ Check if API response has status false
    // if (res.data && res.success=== false) {
    //   return rejectWithValue(res.message || "Forget password failed");
    // }
    
    return res.data;
  } catch (error: any) {
    console.log("Forget Password Error:", error);
    
    if (error.response && error.response.data) {
      const errorMessage = error.response.data.message || "Forget password failed";
      return rejectWithValue(errorMessage);
    }
    
    return rejectWithValue("Network error occurred");
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.loginData = null;
      state.error = null; // ✅ Clear error on logout
    },
    // ✅ Add reducer to clear error manually
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // LOGIN
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<LoginResponse>) => {
        state.loading = false;
        state.error = null;
        state.loginData = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        // ✅ Display the API message from rejectWithValue
        state.error = action.payload ?? "Login failed";
      })
      // SIGNUP
      .addCase(signupUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = null;
        state.loginData = action.payload;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Signup failed";
      })
      // FORGET PASSWORD
      .addCase(forgetPassword.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(forgetPassword.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = null;
        state.loginData = action.payload;
      })
      .addCase(forgetPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Forget password failed";
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
