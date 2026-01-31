import type { ReactNode } from 'react';

type MainLayoutProps = {
  children: ReactNode;
  title?: string;
};

export function MainLayout({ children, title }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      {title && (
        <header className="border-b border-border bg-background/80 backdrop-blur-sm">
          <div className="mx-auto flex max-w-7xl items-center px-4 py-4 sm:px-6 md:px-8">
            <h1 className="text-xl font-semibold text-foreground sm:text-2xl">
              {title}
            </h1>
          </div>
        </header>
      )}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 md:px-8">
        {children}
      </main>
    </div>
  );
}
