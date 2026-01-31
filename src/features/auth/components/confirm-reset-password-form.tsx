'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  zodResolver,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { paths } from '@/config';
import {
  useConfirmResetPassword,
  confirmResetPasswordInputSchema,
  type ConfirmResetPasswordInput,
} from '@/lib/auth';

export function ConfirmResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailFromParams = searchParams.get('email') || '';

  const form = useForm<ConfirmResetPasswordInput>({
    resolver: zodResolver(confirmResetPasswordInputSchema),
    defaultValues: {
      email: emailFromParams,
      code: '',
      newPassword: '',
    },
  });

  const confirmMutation = useConfirmResetPassword({
    onSuccess: () => {
      router.push(paths.auth.signIn.getHref());
    },
  });

  const onSubmit = (values: ConfirmResetPasswordInput) => {
    confirmMutation.mutate(values);
  };

  return (
    <div className="space-y-6">
      {confirmMutation.error && (
        <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {confirmMutation.error instanceof Error
            ? confirmMutation.error.message
            : 'Password reset failed. Please try again.'}
        </div>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            name="email"
            control={form.control}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email address</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    disabled={confirmMutation.isPending || !!emailFromParams}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name="code"
            control={form.control}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Verification code</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="123456"
                    autoComplete="one-time-code"
                    disabled={confirmMutation.isPending}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name="newPassword"
            control={form.control}
            render={({ field }) => (
              <FormItem>
                <FormLabel>New password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    disabled={confirmMutation.isPending}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full text-sm font-semibold"
            disabled={confirmMutation.isPending}
          >
            {confirmMutation.isPending ? 'Resetting...' : 'Reset password'}
          </Button>
        </form>
      </Form>

      <div className="space-y-3">
        <p className="text-center text-xs text-muted-foreground">
          Didn&apos;t receive a code?{' '}
          <Link
            href={paths.auth.resetPassword.getHref()}
            className="font-medium text-primary hover:underline"
          >
            Request new code
          </Link>
        </p>

        <p className="text-center text-xs text-muted-foreground">
          Remember your password?{' '}
          <Link
            href={paths.auth.signIn.getHref()}
            className="font-medium text-primary hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
