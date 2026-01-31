import { cookies } from 'next/headers';

import { env } from '@/config/env';

// Cognito cookie prefix pattern
const COGNITO_COOKIE_PREFIX = `CognitoIdentityServiceProvider.${env.NEXT_PUBLIC_AWS_COGNITO_POOL_CLIENT_ID}`;

/**
 * Get the last authenticated username from Cognito cookies
 */
export const getLastAuthUser = async (): Promise<string | undefined> => {
  if (typeof window !== 'undefined') return undefined;

  try {
    const cookieStore = await cookies();
    return cookieStore.get(`${COGNITO_COOKIE_PREFIX}.LastAuthUser`)?.value;
  } catch {
    return undefined;
  }
};

/**
 * Get Cognito access token from cookies (server-side)
 */
export const getAccessTokenCookie = async (): Promise<string | undefined> => {
  if (typeof window !== 'undefined') return undefined;

  try {
    const cookieStore = await cookies();
    const lastAuthUser = cookieStore.get(
      `${COGNITO_COOKIE_PREFIX}.LastAuthUser`,
    )?.value;

    if (!lastAuthUser) return undefined;

    // URL-encode the username since cookie names use encoded values
    const encodedUser = encodeURIComponent(lastAuthUser);
    return cookieStore.get(
      `${COGNITO_COOKIE_PREFIX}.${encodedUser}.accessToken`,
    )?.value;
  } catch {
    return undefined;
  }
};

/**
 * Get Cognito ID token from cookies (server-side)
 */
export const getIdTokenCookie = async (): Promise<string | undefined> => {
  if (typeof window !== 'undefined') return undefined;

  try {
    const cookieStore = await cookies();
    const lastAuthUser = cookieStore.get(
      `${COGNITO_COOKIE_PREFIX}.LastAuthUser`,
    )?.value;

    if (!lastAuthUser) return undefined;

    // URL-encode the username since cookie names use encoded values
    const encodedUser = encodeURIComponent(lastAuthUser);
    return cookieStore.get(`${COGNITO_COOKIE_PREFIX}.${encodedUser}.idToken`)
      ?.value;
  } catch {
    return undefined;
  }
};

/**
 * Check if user is logged in based on Cognito cookies (server-side)
 */
export const checkLoggedIn = async (): Promise<boolean> => {
  if (typeof window !== 'undefined') return false;

  try {
    const cookieStore = await cookies();
    const lastAuthUser = cookieStore.get(
      `${COGNITO_COOKIE_PREFIX}.LastAuthUser`,
    )?.value;

    if (!lastAuthUser) return false;

    // URL-encode the username since cookie names use encoded values
    const encodedUser = encodeURIComponent(lastAuthUser);

    // Check if access token exists
    const hasAccessToken = !!cookieStore.get(
      `${COGNITO_COOKIE_PREFIX}.${encodedUser}.accessToken`,
    )?.value;
    return hasAccessToken;
  } catch {
    return false;
  }
};
