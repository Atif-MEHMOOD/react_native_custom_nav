import axios, {
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const BASE_URL = "https://api.healmb.com/api/personalDev";

const httpClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// Request Interceptor
httpClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    // Check if this request should skip authorization
    const skipAuth = config.headers?.['skip-auth'] === 'true';
    
    if (!skipAuth) {
      // Fixed: Use correct key 'access_code' instead of empty string
      const token = await AsyncStorage.getItem("access_code");
      if (token) {
        config.headers.set("Authorization", `Bearer ${token}`);
      }
    }
    
    // Remove the custom header so it doesn't get sent to server
    if (config.headers?.['skip-auth']) {
      delete config.headers['skip-auth'];
    }

    console.log("API Request:", {
      url: `${config.baseURL || ""}${config.url || ""}`,
      data: config.data,
      skipAuth,
    });

    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor with logging
httpClient.interceptors.response.use(
  (response: AxiosResponse) => {
    console.log("API Response11:", {
      status: response.status,
      url: `${response.config.baseURL || ""}${response.config.url || ""}`,
      data: response.data,
    });

    return response;
  },
  (error) => {
    console.log("API Error Response222:", {
      status: error.response?.status,
      statusText: error.response?.statusText,
      url: `${error.config?.baseURL || ""}${error.config?.url || ""}`,
      method: error.config?.method?.toUpperCase(),
      errorData: error.response?.data,
      message: error.message,
    });

    return Promise.reject(error);
  }
);

export default httpClient;