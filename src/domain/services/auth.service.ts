import apiClient from './api-client';

/**
 * User interface matching backend response
 */
export interface User {
  id: number
  email: string
  name: string
  role: string
  permissions: UserPermission[]
}

/**
 * Authentication response from backend
 */
export interface AuthResponse {
  data: {
    user: User;
    accessToken: string;
    refreshToken?: string;
  };
}

/**
 * Register request payload
 */
export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

/**
 * Login request payload
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Google OAuth request payload
 */
export interface GoogleOAuthRequest {
  id_token: string;
}

/**
 * Refresh token request
 */
export interface RefreshTokenRequest {
  refreshToken: string;
}

/**
 * Update profile request
 */
export interface UpdateProfileRequest {
  name?: string;
  avatar_url?: string;
}

/**
 * Change password request
 */
export interface ChangePasswordRequest {
  old_password: string;
  new_password: string;
}

/**
 * Profile permission
 */
export interface UserPermission {
  id: number
  name: string
  description: string
}

/**
 * Profile response from backend
 */
export interface ProfileResponse {
  data: {
    user: User
    permissions: UserPermission[]
  }
}

/**
 * Authentication Service
 */
export const authService = {
  /**
   * Register a new user
   */
  async register(data: RegisterRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/register', data);
    return response.data;
  },

  /**
   * Login with email and password
   */
  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/login', data);
    return response.data;
  },

  /**
   * Login with Google OAuth
   */
  async loginWithGoogle(data: GoogleOAuthRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/oauth/google', data);
    return response.data;
  },

  /**
   * Refresh access token
   */
  async refreshToken(data: RefreshTokenRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/auth/refresh', data);
    return response.data;
  },

  async me(): Promise<ProfileResponse> {
    const response = await apiClient.get<ProfileResponse>('/auth/me');
    return response.data;
  },

  /**
   * Logout (invalidate session)
   */
  async logout(): Promise<void> {
    await apiClient.post('/auth/logout');
  },

  /**
   * Get user profile
   */
  async getProfile(): Promise<ProfileResponse> {
    const response = await apiClient.get<ProfileResponse>('/auth/me');
    return response.data;
  },

  /**
   * Update user profile
   */
  async updateProfile(data: UpdateProfileRequest): Promise<User> {
    const response = await apiClient.put<User>('/auth/me', data);
    return response.data;
  },

  /**
   * Change password
   */
  async changePassword(data: ChangePasswordRequest): Promise<void> {
    await apiClient.post('/auth/change-password', data);
  },
};
