import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import { ThemeToggle } from '@/components/ui/theme-toggle';
import { AppProvider } from '@/providers';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Omnivestor – AI-Powered Investment Platform',
  description:
    'Invest smarter with AI. Multi-asset investment platform powered by AI and automated trading. From stocks and crypto to forex — everything in one unified ecosystem.',
  keywords: [
    'investment',
    'AI trading',
    'automated trading',
    'crypto',
    'stocks',
    'forex',
    'portfolio management',
    'algorithmic trading',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="light">
      <body className={`${inter.variable} antialiased`}>
        <AppProvider>
          {/* Global theme switcher (shows on all pages) */}
          <div className="fixed right-4 top-4 z-[60]">
            <div className="rounded-full border border-border bg-background/70 p-1 shadow-lg backdrop-blur">
              <ThemeToggle />
            </div>
          </div>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
