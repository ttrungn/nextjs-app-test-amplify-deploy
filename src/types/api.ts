// Common API types

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiError {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}

// Base entity type
export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

// User roles
export type UserRole = 'ADMIN' | 'USER';

// User type - matches backend API response from /auth/me
export interface User {
  id: string;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  roles: UserRole[];
  created_at: string;
  updated_at: string;
  avatar: string;
}

// Auth response types
export interface AuthResponse {
  user: User;
  accessToken?: string;
  refreshToken?: string;
}
