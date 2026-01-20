import { InternalAxiosRequestConfig } from "axios";

export interface PendingRequest {
  resolve: (value: any) => void;
  reject: (reason?: any) => void;
  config: InternalAxiosRequestConfig | undefined;
}	

export interface TokenData {
  accessToken: string | null;
  refreshToken: string | null;
  expiresAt: number | null;
}