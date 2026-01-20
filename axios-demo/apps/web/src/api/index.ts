import type { RequestConfig } from "axios-wrapper-pro";
import HttpClient from "../utils/http-client";

export default {
  // 用户管理
  getUsers: () => HttpClient.get("/api/users"),
  getUser: (id: number) => HttpClient.get(`/api/users/${id}`),
  createUser: (data: any) => HttpClient.post("/api/users", data),
  updateUser: (id: number, params: any) => HttpClient.put(`/api/users/${id}`, params),
  deleteUser: (id: number) => HttpClient.delete(`/api/users/${id}`),

  // 延迟请求
  delayRequest: (options: RequestConfig) => HttpClient.get(`/api/test/delay`, options),
  longPoll: (options: RequestConfig) => HttpClient.get(`/api/test/longpoll`, options),

  // 重试请求
  retryRequest: (options: RequestConfig) => HttpClient.get(`/api/test/unstable`, options),
  resetUnstable: () => HttpClient.post(`/api/test/unstable/reset`),

  // 错误处理
  testError: (code: number) => HttpClient.get(`/api/test/error/${code}`),

	// Token 刷新机制
  setQuickExpiry: (seconds: number) => HttpClient.post("/api/auth/set-quick-expiry", { seconds }),
	resetExpiry: () => HttpClient.post("/api/auth/reset-expiry"),
  login: (data: any) => HttpClient.post("/api/auth/login", data),
  logout: (data: any) => HttpClient.post("/api/auth/logout", data),
	refreshAccessToken: (data: any) => HttpClient.post("/api/auth/refresh", data),
	getProtectedData: () => HttpClient.get("/api/protected/data"),
	getProfile: () => HttpClient.get("/api/auth/profile"),
};
