'use client';

import { usePathname, useRouter } from 'next/navigation';
import { ReactNode, useEffect } from 'react';

import { paths } from '@/config/paths';
import { useUser } from '@/lib/auth';

type SettingsLayoutProps = {
  children: ReactNode;
};

export const SettingsLayout = ({ children }: SettingsLayoutProps) => {
  const user = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Redirect to sign-in if user is not authenticated
    if (!user.isLoading && !user.data) {
      router.replace(paths.auth.signIn.getHref(pathname));
    }
  }, [user.isLoading, user.data, router, pathname]);

  // Show loading while checking auth status
  if (user.isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  // Don't render children until we confirm user is authenticated
  if (!user.data) {
    return null;
  }

  return <>{children}</>;
};
