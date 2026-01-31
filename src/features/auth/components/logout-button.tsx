'use client';

import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { Button, type ButtonProps } from '@/components/ui/button';
import { paths } from '@/config';
import { useLogout } from '@/lib/auth';

interface LogoutButtonProps extends Omit<ButtonProps, 'onClick'> {
  redirectTo?: string;
  onLogoutSuccess?: () => void;
}

export function LogoutButton({
  redirectTo = paths.auth.signIn.getHref(),
  onLogoutSuccess,
  children,
  ...props
}: LogoutButtonProps) {
  const router = useRouter();

  const logoutMutation = useLogout({
    onSuccess: () => {
      onLogoutSuccess?.();
      router.push(redirectTo);
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <Button
      onClick={handleLogout}
      disabled={logoutMutation.isPending}
      {...props}
    >
      {logoutMutation.isPending ? (
        'Signing out...'
      ) : children ? (
        children
      ) : (
        <>
          <LogOut className="mr-2 h-4 w-4" />
          Sign out
        </>
      )}
    </Button>
  );
}
