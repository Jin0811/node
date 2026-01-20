import Api from "../api/index";
import { sync } from "./common";
import { TokenData } from "../types";

class TokenManager {
  private static instance: TokenManager;
  private accessToken: string | null = null;
  private refreshToken: string | null = null;
  private expiresAt: number | null = null;

  private constructor() {}

  public static getInstance(): TokenManager {
    if (!TokenManager.instance) {
      TokenManager.instance = new TokenManager();
    }
    return TokenManager.instance;
  }

  setTokens(accessToken: string, refreshToken: string, expiresIn: number): void {
    this.accessToken = accessToken;
    this.refreshToken = refreshToken;
    this.expiresAt = Date.now() + expiresIn * 1000;

    // 持久化存储
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("refreshToken", refreshToken);
    localStorage.setItem("tokenExpiresAt", this.expiresAt.toString());
  }

  getAccessToken(): string | null {
    return this.accessToken || localStorage.getItem("accessToken");
  }

  getRefreshToken(): string | null {
    return this.refreshToken || localStorage.getItem("refreshToken");
  }

  isTokenExpired(): boolean {
    const expiresAt = this.expiresAt || parseInt(localStorage.getItem("tokenExpiresAt") || "0");
    return Date.now() >= expiresAt;
  }

  getTimeUntilExpiry(): number {
    const expiresAt = this.expiresAt || parseInt(localStorage.getItem("tokenExpiresAt") || "0");
    return Math.max(0, Math.floor((expiresAt - Date.now()) / 1000));
  }

  clearTokens(): void {
    this.accessToken = null;
    this.refreshToken = null;
    this.expiresAt = null;
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("tokenExpiresAt");
  }

  loadFromStorage(): boolean {
    this.accessToken = localStorage.getItem("accessToken");
    this.refreshToken = localStorage.getItem("refreshToken");
    const storedExpiresAt = localStorage.getItem("tokenExpiresAt");
    this.expiresAt = storedExpiresAt ? parseInt(storedExpiresAt) : null;
    return !!this.accessToken;
  }

  getTokenData(): TokenData {
    return {
      accessToken: this.getAccessToken(),
      refreshToken: this.getRefreshToken(),
      expiresAt: this.expiresAt,
    };
  }

  async refreshTokens() {
    // 判断是否有 refresh token
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      const err = new Error("refreshToken不存在");
      return [err, null];
    }
    // 刷新 access token
    const [err, res] = await sync(Api.refreshAccessToken({ refreshToken }));
    if (res && !err) {
      const { accessToken, refreshToken, expiresIn } = res.data;
      this.setTokens(accessToken, refreshToken, expiresIn);
      return [null, accessToken];
    } else {
      return [err, null];
    }
  }
}

export default TokenManager;
