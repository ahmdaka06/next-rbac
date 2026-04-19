import apiClient from './api-client'
import type { ApiResponse } from './api-response'

export interface Role {
  id: number
  name: string
}

export interface UserPermission {
  id: number
  name: string
  description?: string
}

export interface User {
  id: number
  name: string
  email: string
  role: Role
  permissions?: UserPermission[]
}

export interface AuthPayload {
  user: User
  accessToken: string
  refreshToken: string
}

export type AuthResponse = ApiResponse<AuthPayload>
export type ProfileResponse = ApiResponse<{ user: User }>
export type LogoutResponse = ApiResponse<null>

export interface RegisterRequest {
  name: string
  email: string
  password: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RefreshTokenRequest {
  refresh_token: string
}

export const authService = {
  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/register', data)
    return response.data
  },

  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/login', data)
    return response.data
  },

  async refreshToken(data: RefreshTokenRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/refresh', data)
    return response.data
  },

  async logout(data: RefreshTokenRequest): Promise<LogoutResponse> {
    const response = await apiClient.post<LogoutResponse>('/auth/logout', data)
    return response.data
  },

  async me(): Promise<ProfileResponse> {
    const response = await apiClient.get<ProfileResponse>('/auth/me')
    return response.data
  },
}
