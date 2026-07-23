export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000/api/v1";

export const APP_CONFIG = {
  appName: "Menisoft Spa",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  accessTokenCookieName: "ms_access_token",
  refreshTokenCookieName: "ms_refresh_token",
  otpPendingCookieName: "ms_otp_pending",
  adminAccessTokenCookieName: "ms_admin_access",
  adminRefreshTokenCookieName: "ms_admin_refresh",
  tokenRefreshBuffer: 60,
  otpExpirySeconds: 59,
} as const;
