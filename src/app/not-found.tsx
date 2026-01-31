import {
  TrendingUp,
  LayoutDashboard,
  Headphones,
  ShieldCheck,
  HelpCircle,
  FileText,
} from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { paths } from '@/config/paths';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      {/* Large 404 Background Text */}
      <div className="pointer-events-none absolute select-none text-[20rem] font-bold text-muted/20 sm:text-[25rem]">
        404
      </div>

      {/* Icon */}
      <div className="relative z-10 mb-8">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
          <svg
            className="h-12 w-12 text-primary"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <circle cx="12" cy="8" r="3" />
            <circle cx="6" cy="14" r="2" />
            <circle cx="18" cy="14" r="2" />
            <circle cx="12" cy="18" r="2" />
            <circle cx="8" cy="11" r="1.5" />
            <circle cx="16" cy="11" r="1.5" />
          </svg>
        </div>
        {/* Decorative elements */}
        <div className="absolute -right-2 -top-2 h-4 w-4 text-primary/60">
          <TrendingUp className="h-4 w-4 rotate-45" />
        </div>
        <div className="absolute -bottom-1 -left-3 h-3 w-3 text-primary/40">
          <TrendingUp className="h-3 w-3 -rotate-45" />
        </div>
      </div>

      {/* Text Content */}
      <div className="relative z-10 text-center">
        <h1 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">
          Lost in the market?
        </h1>
        <p className="mb-8 max-w-md text-muted-foreground">
          The page you are looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back to your investments.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg">
            <Link href={paths.home.getHref()}>
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href={paths.public.contact.getHref()}>
              <Headphones className="mr-2 h-4 w-4" />
              Contact Support
            </Link>
          </Button>
        </div>
      </div>

      {/* Quick Links */}
      <div className="relative z-10 mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
        <Link
          href="#"
          className="flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          <ShieldCheck className="h-4 w-4" />
          System Status
        </Link>
        <Link
          href="#"
          className="flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          <HelpCircle className="h-4 w-4" />
          Help Center
        </Link>
        <Link
          href="#"
          className="flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          <FileText className="h-4 w-4" />
          API Docs
        </Link>
      </div>
    </div>
  );
}
