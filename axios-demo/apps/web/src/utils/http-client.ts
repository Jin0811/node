import { AxiosWrapperPro } from "axios-wrapper-pro";
import axios, { isCancel, type InternalAxiosRequestConfig } from "axios";
import TokenManager from "./token-manager";

const tokenManagerInstance = TokenManager.getInstance();
import { PendingRequest } from "../types";

let isRefreshing = false;
const pendingRequests: PendingRequest[] = [];

const httpClient = new AxiosWrapperPro({
  baseURL: "http://localhost:3000",
  headers: {
    "Content-Type": "application/json; charset=utf-8",
  },
  retry: {
    // count: 3, // 由调用时的 retry.count 决定，全局不作限制
    delay: 1000,
    condition(error) {
      if (isCancel(error)) return false;
      if (!error?.response) return true; // 网络错误
      return error?.response?.status >= 500; // 服务端错误
    },
  },
  interceptors: {
    request: (config) => {
      if (config.method?.toUpperCase() === "GET") {
        config.headers._t = Date.now();
      }
      const accessToken = localStorage.getItem("accessToken");
      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
      return config;
    },
    requestError: (error) => {
      return Promise.reject(error);
    },
    response: (response) => {
      return response.data;
    },
    responseError: async (error) => {
      // 检查是否是取消请求的错误
      if (axios.isCancel(error)) {
        return Promise.reject(error);
      }

      // 检查是否是 401 错误（token 过期）
      if (error.response?.status === 401) {
        const originalRequest: InternalAxiosRequestConfig | undefined = error.config;

        // 避免刷新接口本身的 401 错误导致无限循环
        if (originalRequest?.url?.includes("/auth/refresh")) {
          tokenManagerInstance.clearTokens();
          return Promise.reject(error);
        }

        // 如果正在刷新 token，将请求加入等待队列
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            pendingRequests.push({ resolve, reject, config: originalRequest });
          });
        }

        // 尝试刷新 token
        isRefreshing = true;
        try {
          const [err, newToken] = await tokenManagerInstance.refreshTokens();
          if (newToken && !err && originalRequest) {
            originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
            // 通知所有等待的请求成功
            pendingRequests.forEach(({ resolve, config }) => {
              config!.headers["Authorization"] = `Bearer ${newToken}`;
              resolve(axios(config as any));
            });
            pendingRequests.length = 0;
            return axios(originalRequest as any);
          } else {
            tokenManagerInstance.clearTokens();
            // 通知所有等待的请求失败
            pendingRequests.forEach(({ reject }) => {
              reject(error);
            });
            pendingRequests.length = 0;
            return Promise.reject(error);
          }
        } finally {
          isRefreshing = false;
        }
      }

      return Promise.reject(error);
    },
  },
});

export default httpClient;
