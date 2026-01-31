'use client';

import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  signIn,
  signUp,
  signOut,
  resetPassword,
  confirmResetPassword,
  signInWithRedirect,
  confirmSignUp,
  resendSignUpCode,
  fetchAuthSession,
} from 'aws-amplify/auth';
import { z } from 'zod';

import { User } from '@/types/api';

import { api } from './api-client';

// ============================================================================
// User Query & Hooks
// ============================================================================

const userQueryKey = ['user'];

/**
 * Get the current authenticated user from backend API
 * The backend endpoint returns user data based on the session cookie
 */
export const getUser = async (): Promise<User | null> => {
  try {
    const user = await api.get<User>('/auth/me');
    return user;
  } catch {
    return null;
  }
};

/**
 * Get current auth session (tokens)
 */
export const getAuthSession = async () => {
  try {
    const session = await fetchAuthSession();
    return {
      accessToken: session.tokens?.accessToken?.toString(),
      idToken: session.tokens?.idToken?.toString(),
    };
  } catch {
    return null;
  }
};

/**
 * Query options for fetching current user
 */
export const getUserQueryOptions = () => {
  return queryOptions({
    queryKey: userQueryKey,
    queryFn: getUser,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: false,
  });
};

/**
 * Hook to get current authenticated user
 */
export const useUser = () => useQuery(getUserQueryOptions());

// ============================================================================
// Login
// ============================================================================

export const loginInputSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LoginInput = z.infer<typeof loginInputSchema>;

const loginWithEmailAndPassword = async (data: LoginInput): Promise<User> => {
  // Ensure any existing session is cleared before signing in
  try {
    await signOut();
  } catch {
    // Ignore errors if no session exists
  }

  const result = await signIn({
    username: data.email,
    password: data.password,
  });

  if (result.isSignedIn) {
    const user = await getUser();
    if (!user) {
      throw new Error(
        'Cannot log you in at this time. Please try again later.',
      );
    }
    return user;
  }

  // Handle different sign-in steps
  if (result.nextStep.signInStep === 'CONFIRM_SIGN_UP') {
    throw new Error('Please verify your email before signing in');
  }

  // if (
  //   result.nextStep.signInStep === 'CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED'
  // ) {
  //   throw new Error('You need to set a new password');
  // }

  throw new Error('Login failed. Please try again.');
};

export const useLogin = ({
  onSuccess,
}: { onSuccess?: (user: User) => void } = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: loginWithEmailAndPassword,
    onSuccess: (user) => {
      queryClient.setQueryData(userQueryKey, user);
      onSuccess?.(user);
    },
  });
};

// ============================================================================
// Register
// ============================================================================

export const registerInputSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  fullName: z.string().min(2, 'Name is required'),
});

export type RegisterInput = z.infer<typeof registerInputSchema>;

interface RegisterResult {
  isSignUpComplete: boolean;
  userId?: string;
  nextStep: string;
}

const registerWithEmailAndPassword = async (
  data: RegisterInput,
): Promise<RegisterResult> => {
  const [firstName, ...lastNameParts] = data.fullName.split(' ');
  const lastName = lastNameParts.join(' ') || firstName;

  const result = await signUp({
    username: data.email,
    password: data.password,
    options: {
      userAttributes: {
        email: data.email,
        name: data.fullName,
        given_name: firstName,
        family_name: lastName,
      },
    },
  });

  return {
    isSignUpComplete: result.isSignUpComplete,
    userId: result.userId,
    nextStep: result.nextStep.signUpStep,
  };
};

export const useRegister = ({
  onSuccess,
}: { onSuccess?: (result: RegisterResult) => void } = {}) => {
  return useMutation({
    mutationFn: registerWithEmailAndPassword,
    onSuccess: (result) => {
      onSuccess?.(result);
    },
  });
};

// ============================================================================
// Confirm Sign Up (Email Verification)
// ============================================================================

export const confirmSignUpInputSchema = z.object({
  email: z.string().email('Invalid email address'),
  code: z.string().min(1, 'Verification code is required'),
});

export type ConfirmSignUpInput = z.infer<typeof confirmSignUpInputSchema>;

const confirmSignUpWithCode = async (
  data: ConfirmSignUpInput,
): Promise<boolean> => {
  const result = await confirmSignUp({
    username: data.email,
    confirmationCode: data.code,
  });
  return result.isSignUpComplete;
};

export const useConfirmSignUp = ({
  onSuccess,
}: { onSuccess?: () => void } = {}) => {
  return useMutation({
    mutationFn: confirmSignUpWithCode,
    onSuccess: () => {
      onSuccess?.();
    },
  });
};

// ============================================================================
// Resend Verification Code
// ============================================================================

const resendVerificationCode = async (email: string): Promise<void> => {
  await resendSignUpCode({ username: email });
};

export const useResendVerificationCode = ({
  onSuccess,
}: { onSuccess?: () => void } = {}) => {
  return useMutation({
    mutationFn: resendVerificationCode,
    onSuccess: () => {
      onSuccess?.();
    },
  });
};

// ============================================================================
// Logout
// ============================================================================

const logout = async (): Promise<void> => {
  await signOut();
};

export const useLogout = ({ onSuccess }: { onSuccess?: () => void } = {}) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: userQueryKey });
      queryClient.clear();
      onSuccess?.();
    },
  });
};

// ============================================================================
// Reset Password (Forgot Password)
// ============================================================================

export const forgotPasswordInputSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordInputSchema>;

const sendResetPasswordCode = async (
  data: ForgotPasswordInput,
): Promise<void> => {
  await resetPassword({ username: data.email });
};

export const useForgotPassword = ({
  onSuccess,
}: { onSuccess?: () => void } = {}) => {
  return useMutation({
    mutationFn: sendResetPasswordCode,
    onSuccess: () => {
      onSuccess?.();
    },
  });
};

// ============================================================================
// Confirm Reset Password
// ============================================================================

export const confirmResetPasswordInputSchema = z.object({
  email: z.string().email('Invalid email address'),
  code: z.string().min(1, 'Verification code is required'),
  newPassword: z.string().min(8, 'Password must be at least 8 characters'),
});

export type ConfirmResetPasswordInput = z.infer<
  typeof confirmResetPasswordInputSchema
>;

const confirmResetPasswordWithCode = async (
  data: ConfirmResetPasswordInput,
): Promise<void> => {
  await confirmResetPassword({
    username: data.email,
    confirmationCode: data.code,
    newPassword: data.newPassword,
  });
};

export const useConfirmResetPassword = ({
  onSuccess,
}: { onSuccess?: () => void } = {}) => {
  return useMutation({
    mutationFn: confirmResetPasswordWithCode,
    onSuccess: () => {
      onSuccess?.();
    },
  });
};

// ============================================================================
// Social Login (Google)
// ============================================================================

export const loginWithGoogle = async (): Promise<void> => {
  await signInWithRedirect({ provider: 'Google' });
};

export const useLoginWithGoogle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: loginWithGoogle,
    onSuccess: async () => {
      // After redirect back, refetch user
      const user = await getUser();
      if (user) {
        queryClient.setQueryData(userQueryKey, user);
      }
    },
  });
};

// ============================================================================
// Auth State Helpers
// ============================================================================

/**
 * Invalidate user query to force refetch
 */
export const useInvalidateUser = () => {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: userQueryKey });
};
