'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { ReactNode, useEffect } from 'react';

import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';

type LayoutProps = {
  children: ReactNode;
};

export const AuthLayout = ({ children }: LayoutProps) => {
  const user = useUser();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const redirectTo = searchParams?.get('redirectTo');

  // Determine title and subtitle based on current page
  const getPageInfo = () => {
    if (pathname === paths.auth.signIn.getHref()) {
      return {
        title: 'Welcome back',
        subtitle:
          'Enter your credentials or continue with Google to access your workspace.',
      };
    }
    if (pathname === paths.auth.signUp.getHref()) {
      return {
        title: 'Create your account',
        subtitle: 'Start your investment journey with AI-powered insights.',
      };
    }
    if (pathname.includes('verify-email')) {
      return {
        title: 'Verify your email',
        subtitle:
          'Enter the verification code sent to your email address to complete registration.',
      };
    }
    if (pathname.includes('reset-password') && !pathname.includes('confirm')) {
      return {
        title: 'Reset password',
        subtitle:
          "Enter your email address and we'll send you a code to reset your password.",
      };
    }
    if (pathname.includes('confirm-reset-password')) {
      return {
        title: 'Set new password',
        subtitle:
          'Enter the verification code from your email and choose a new password.',
      };
    }
    return {
      title: 'Authentication',
      subtitle: 'Secure access to your Omnivestor workspace.',
    };
  };

  const { title, subtitle } = getPageInfo();

  // Redirect to dashboard if user is already logged in
  useEffect(() => {
    if (user.data) {
      router.replace(
        redirectTo
          ? decodeURIComponent(redirectTo)
          : paths.app.settings.profile.getHref(),
      );
    }
  }, [user.data, router, redirectTo]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-4 py-8 lg:flex-row lg:items-center lg:justify-between">
        {/* Left hero / marketing panel */}
        <div className="flex-1 space-y-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span>Omnivestor Platform</span>
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Invest smarter with{' '}
              <span className="text-primary">AI-powered decisions</span>
            </h1>
            <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
              Unlock predictive analytics and automated portfolio management to
              grow your wealth steadily — with institutional-grade security and
              control.
            </p>
          </div>

          <div className="grid max-w-xl gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border/80 bg-card/60 p-4 shadow-sm">
              <p className="text-sm font-semibold text-foreground">
                Bank-grade security
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Enterprise-level encryption and rigorous access controls.
              </p>
            </div>
            <div className="rounded-xl border border-border/80 bg-card/60 p-4 shadow-sm">
              <p className="text-sm font-semibold text-foreground">
                AI-driven strategies
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Predictive models scanning markets 24/7 for opportunity.
              </p>
            </div>
            <div className="rounded-xl border border-border/80 bg-card/60 p-4 shadow-sm">
              <p className="text-sm font-semibold text-foreground">
                Multi-asset trading
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Crypto, stocks, ETFs, and more in one workspace.
              </p>
            </div>
            <div className="rounded-xl border border-border/80 bg-card/60 p-4 shadow-sm">
              <p className="text-sm font-semibold text-foreground">
                Automated &amp; manual
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Hybrid execution modes for every trading style.
              </p>
            </div>
          </div>
        </div>

        {/* Right auth card (page content) */}
        <div className="flex-1">
          <div className="mx-auto w-full max-w-md rounded-2xl border border-border bg-card/95 p-6 shadow-xl shadow-black/30 backdrop-blur-sm">
            <div className="mb-6 space-y-1 text-left">
              <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
                {title}
              </h2>
              <p className="text-xs text-muted-foreground sm:text-sm">
                {subtitle}
              </p>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};
