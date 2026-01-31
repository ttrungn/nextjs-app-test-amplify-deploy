// Type-safe route paths

export const paths = {
  home: {
    getHref: () => '/',
  },

  // Auth routes
  auth: {
    signIn: {
      getHref: (redirectTo?: string | null | undefined) =>
        `/auth/sign-in${redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ''}`,
    },
    signUp: {
      getHref: (redirectTo?: string | null | undefined) =>
        `/auth/sign-up${redirectTo ? `?redirectTo=${encodeURIComponent(redirectTo)}` : ''}`,
    },
    resetPassword: {
      getHref: () => '/auth/reset-password',
    },
    verifyEmail: {
      getHref: (email?: string | null | undefined) =>
        `/auth/verify-email${email ? `?email=${encodeURIComponent(email)}` : ''}`,
    },
    confirmResetPassword: {
      getHref: (email?: string | null | undefined) =>
        `/auth/confirm-reset-password${email ? `?email=${encodeURIComponent(email)}` : ''}`,
    },
  },

  // App routes (protected)
  app: {
    root: {
      getHref: () => '/',
    },
    dashboard: {
      getHref: () => '/dashboard',
    },
    portfolio: {
      getHref: () => '/portfolio',
    },
    trades: {
      getHref: () => '/trades',
    },
    insights: {
      getHref: () => '/insights',
    },
    settings: {
      getHref: () => '/settings',
      profile: {
        getHref: () => '/settings/profile',
      },
    },
  },

  // Public routes
  public: {
    about: {
      getHref: () => '/about',
    },
    contact: {
      getHref: () => '/contact',
    },
    pricing: {
      getHref: () => '/pricing',
    },
  },
} as const;

export type PathsType = typeof paths;
