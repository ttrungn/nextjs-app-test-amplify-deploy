import type { Metadata } from 'next';
import { ReactNode, Suspense } from 'react';
import { ErrorBoundary } from 'react-error-boundary';

import { SettingsLayout as SettingsLayoutComponent } from './_components/settings-layout';

export const metadata: Metadata = {
  title: 'Omnivestor – Settings',
  description: 'Manage your Omnivestor account settings.',
};

const SettingsLayout = ({ children }: { children: ReactNode }) => {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      }
    >
      <ErrorBoundary fallback={<div>Something went wrong!</div>}>
        <SettingsLayoutComponent>{children}</SettingsLayoutComponent>
      </ErrorBoundary>
    </Suspense>
  );
};

export default SettingsLayout;
