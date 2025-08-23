


// // export default new ApiClient();
// import httpClient from "./httpClient";

// export interface ApiResponse<T> {
//   status: boolean;
//   data: T | null;
//   msg: string;
// }
// const handleResponse = <T>(res: any): ApiResponse<T> => {
//   if (res.data && res.data.status === false) {
//     return {
//       status: false,
//       data: null,
//       msg: res.data.msg || "Request failed",
//     };
//   }
  
//   return {
//     status: true,
//     data: res.data, // Extract the actual data if it's nested
//     msg: res.data?.msg || "Success",
//   };
// };


// const handleError = <T>(error: any): ApiResponse<T> => ({
//   status: false,
//   data: null,
//   msg: error?.response?.data?.msg || error.message || "Request failed",
// });


// export const apiClient = {
//   async get<T>(url: string, params: Record<string, any> = {}): Promise<ApiResponse<T>> {
//     try {
//       const res = await httpClient.get<T>(url, { params });
//       return handleResponse<T>(res);
//     } catch (error: any) {
//       return handleError<T>(error);
//     }
//   },

//   async post<T>(url: string, data: any = {}, params: Record<string, any> = {}): Promise<ApiResponse<T>> {
//     try {
//       const res = await httpClient.post<T>(url, data, { params });
//       return handleResponse<T>(res);
//     } catch (error: any) {
//       return handleError<T>(error);
//     }
//   },

//   async put<T>(url: string, data: any = {}, params: Record<string, any> = {}): Promise<ApiResponse<T>> {
//     try {
//       const res = await httpClient.put<T>(url, data, { params });
//       return handleResponse<T>(res);
//     } catch (error: any) {
//       return handleError<T>(error);
//     }
//   },

//   async del<T>(url: string, params: Record<string, any> = {}): Promise<ApiResponse<T>> {
//     try {
//       const res = await httpClient.delete<T>(url, { params });
//       return handleResponse<T>(res);
//     } catch (error: any) {
//       return handleError<T>(error);
//     }
//   },

//   // Auth-specific APIs
//   async login<T>(url: string, data: any = {}): Promise<ApiResponse<T>> {
//     try {
//       const res = await httpClient.post<T>(url, data);
//       return handleResponse<T>(res);
//     } catch (error: any) {
//       return handleError<T>(error);
//     }
//   },

//   async signup<T>(url: string, data: any = {}): Promise<ApiResponse<T>> {
//     try {
//       const res = await httpClient.post<T>(url, data);
//       return handleResponse<T>(res);
//     } catch (error: any) {
//       return handleError<T>(error);
//     }
//   },

//   async forgetPassword<T>(url: string, data: any = {}): Promise<ApiResponse<T>> {
//     try {
//       const res = await httpClient.post<T>(url, data);
//       return handleResponse<T>(res);
//     } catch (error: any) {
//       return handleError<T>(error);
//     }
//   },

//   async verifyEmail<T>(url: string, data: any = {}): Promise<ApiResponse<T>> {
//     try {
//       const res = await httpClient.post<T>(url, data);
//       return handleResponse<T>(res);
//     } catch (error: any) {
//       return handleError<T>(error);
//     }
//   },
// };

// export default apiClient;
import httpClient from "./httpClient";

export interface ApiResponse<T> {
  status: boolean;
  data: T | null;
  msg: string;
}

const handleResponse = <T>(res: any): ApiResponse<T> => {
  if (res.data && res.data.status === false) {
    return {
      status: false,
      data: null,
      msg: res.data.msg || "Request failed",
    };
  }
  
  return {
    status: true,
    data: res.data,
    msg: res.data?.msg || "Success",
  };
};

const handleError = <T>(error: any): ApiResponse<T> => ({
  status: false,
  data: null,
  msg: error?.response?.data?.msg || error.message || "Request failed",
});

export const apiClient = {
  // Regular APIs with authorization
  async get<T>(url: string, params: Record<string, any> = {}): Promise<ApiResponse<T>> {
    try {
      const res = await httpClient.get<T>(url, { params });
      return handleResponse<T>(res);
    } catch (error: any) {
      return handleError<T>(error);
    }
  },

  async post<T>(url: string, data: any = {}, params: Record<string, any> = {}): Promise<ApiResponse<T>> {
    try {
      const res = await httpClient.post<T>(url, data, { params });
      return handleResponse<T>(res);
    } catch (error: any) {
      return handleError<T>(error);
    }
  },

  async put<T>(url: string, data: any = {}, params: Record<string, any> = {}): Promise<ApiResponse<T>> {
    try {
      const res = await httpClient.put<T>(url, data, { params });
      return handleResponse<T>(res);
    } catch (error: any) {
      return handleError<T>(error);
    }
  },

  async del<T>(url: string, params: Record<string, any> = {}): Promise<ApiResponse<T>> {
    try {
      const res = await httpClient.delete<T>(url, { params });
      return handleResponse<T>(res);
    } catch (error: any) {
      return handleError<T>(error);
    }
  },

  // Auth-specific APIs WITHOUT authorization header
  async login<T>(url: string, data: any = {}): Promise<ApiResponse<T>> {
    try {
      const res = await httpClient.post<T>(url, data, {
        headers: { 'skip-auth': 'true' }
      });
      return handleResponse<T>(res);
    } catch (error: any) {
      return handleError<T>(error);
    }
  },

  async signup<T>(url: string, data: any = {}): Promise<ApiResponse<T>> {
    try {
      const res = await httpClient.post<T>(url, data, {
        headers: { 'skip-auth': 'true' }
      });
      return handleResponse<T>(res);
    } catch (error: any) {
      return handleError<T>(error);
    }
  },

  async forgetPassword<T>(url: string, data: any = {}): Promise<ApiResponse<T>> {
    try {
      const res = await httpClient.post<T>(url, data, {
        headers: { 'skip-auth': 'true' }
      });
      return handleResponse<T>(res);
    } catch (error: any) {
      return handleError<T>(error);
    }
  },

  async verifyEmail<T>(url: string, data: any = {}): Promise<ApiResponse<T>> {
    try {
      const res = await httpClient.post<T>(url, data, {
        headers: { 'skip-auth': 'true' }
      });
      return handleResponse<T>(res);
    } catch (error: any) {
      return handleError<T>(error);
    }
  },
};

export default apiClient;