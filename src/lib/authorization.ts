import { User, UserRole } from '@/types/api';

/**
 * Authorization utilities for role-based access control
 * Adapted for Omnivestor with backend user roles
 */

// ============================================================================
// Role Checks
// ============================================================================

/**
 * Check if user has a specific role
 */
export const hasRole = (
  user: User | null | undefined,
  role: UserRole,
): boolean => {
  return user?.roles?.includes(role) ?? false;
};

/**
 * Check if user is an admin
 */
export const isAdmin = (user: User | null | undefined): boolean => {
  return hasRole(user, 'ADMIN');
};

/**
 * Check if user is a regular user
 */
export const isUser = (user: User | null | undefined): boolean => {
  return hasRole(user, 'USER');
};

// ============================================================================
// Feature Access Permissions
// ============================================================================

/**
 * Check if user can access the dashboard
 */
export const canAccessDashboard = (user: User | null | undefined): boolean => {
  return user !== null && user !== undefined;
};

/**
 * Check if user can view portfolio
 */
export const canViewPortfolio = (user: User | null | undefined): boolean => {
  return user !== null && user !== undefined;
};

/**
 * Check if user can manage trades
 */
export const canManageTrades = (user: User | null | undefined): boolean => {
  return user !== null && user !== undefined;
};

/**
 * Check if user can view market data
 */
export const canViewMarketData = (user: User | null | undefined): boolean => {
  return user !== null && user !== undefined;
};

/**
 * Check if user can access AI insights
 */
export const canAccessAIInsights = (user: User | null | undefined): boolean => {
  return user !== null && user !== undefined;
};

// ============================================================================
// Admin-Only Permissions
// ============================================================================

/**
 * Check if user can view all users (admin only)
 */
export const canViewUsers = (user: User | null | undefined): boolean => {
  return isAdmin(user);
};

/**
 * Check if user can manage users (admin only)
 */
export const canManageUsers = (user: User | null | undefined): boolean => {
  return isAdmin(user);
};

/**
 * Check if user can access admin settings
 */
export const canAccessAdminSettings = (
  user: User | null | undefined,
): boolean => {
  return isAdmin(user);
};

/**
 * Check if user can view system analytics
 */
export const canViewSystemAnalytics = (
  user: User | null | undefined,
): boolean => {
  return isAdmin(user);
};
