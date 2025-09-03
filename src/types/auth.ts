import { BaseEntity,UserAuthInfo } from "./core";

// Authentication requests
export interface LoginRequest {
  email: string;
  password: string;
  remember_me?: boolean;
}

export interface Auth0CallbackRequest {
  code: string;
  state?: string;
}

export interface RefreshTokenRequest {
  refresh_token: string;
}

export interface LogoutRequest {
  refresh_token: string;
}

// Authentication responses
export interface LoginResponse {
  token: string;
  refresh_token: string;
  expires_in: number;
  user: UserAuthInfo;
}

export interface RefreshTokenResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
}

export interface AuthConfig {
  auth0_domain: string;
  auth0_client_id: string;
  auth0_audience: string;
}

// API Key types
export interface ApiKey extends BaseEntity {
  user_id: string;
  name: string;
  key: string;
  last_used?: string;
  expires_at?: string;
}

export interface CreateApiKeyRequest {
  name: string;
  expires_in_days?: number;
}

export interface CreateApiKeyResponse {
  id: string;
  key: string;
  name: string;
  expires_at?: string;
  created_at: string;
}