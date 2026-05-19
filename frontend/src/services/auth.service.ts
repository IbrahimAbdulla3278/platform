import api from './api';
import type { LoginResponse, RegisterResponse, RefreshTokenResponse } from '@/types';

export const TOKEN_KEYS = {
  accessToken: 'accessToken',
  refreshToken: 'refreshToken',
} as const;

export function setTokens(accessToken: string, refreshToken: string) {
  localStorage.setItem(TOKEN_KEYS.accessToken, accessToken);
  localStorage.setItem(TOKEN_KEYS.refreshToken, refreshToken);
}

export function getAccessToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEYS.accessToken);
}

export function getRefreshToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEYS.refreshToken);
}

export function clearTokens() {
  localStorage.removeItem(TOKEN_KEYS.accessToken);
  localStorage.removeItem(TOKEN_KEYS.refreshToken);
}

export function isAuthenticated(): boolean {
  return !!getAccessToken();
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const { data } = await api.post<{ success: boolean; data: LoginResponse }>(
    '/auth/login',
    { email, password }
  );
  const { accessToken, refreshToken } = data.data;
  setTokens(accessToken, refreshToken);
  return data.data;
}

export async function register(
  name: string,
  email: string,
  password: string
): Promise<RegisterResponse> {
  const { data } = await api.post<{ success: boolean; data: RegisterResponse }>(
    '/auth/register',
    { name, email, password }
  );
  const { accessToken, refreshToken } = data.data;
  setTokens(accessToken, refreshToken);
  return data.data;
}

export async function refreshToken(
  token: string
): Promise<RefreshTokenResponse> {
  const { data } = await api.post<{ success: boolean; data: RefreshTokenResponse }>(
    '/auth/refresh',
    { refreshToken: token }
  );
  const { accessToken, refreshToken: newRefreshToken } = data.data;
  setTokens(accessToken, newRefreshToken);
  return data.data;
}
