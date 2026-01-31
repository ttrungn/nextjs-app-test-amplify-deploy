'use client';

import '@/lib/amplify';
import { QueryProvider } from './query-provider';
import { ThemeProvider } from './theme-provider';

interface AppProviderProps {
  children: React.ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  return (
    <ThemeProvider>
      <QueryProvider>{children}</QueryProvider>
    </ThemeProvider>
  );
}
