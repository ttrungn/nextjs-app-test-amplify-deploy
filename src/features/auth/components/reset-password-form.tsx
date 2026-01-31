'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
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
  useForgotPassword,
  forgotPasswordInputSchema,
  type ForgotPasswordInput,
} from '@/lib/auth';

export function ResetPasswordForm() {
  const router = useRouter();
  const [emailSent, setEmailSent] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');

  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordInputSchema),
    defaultValues: {
      email: '',
    },
  });

  const forgotPasswordMutation = useForgotPassword({
    onSuccess: () => {
      setSubmittedEmail(form.getValues('email'));
      setEmailSent(true);
    },
  });

  const onSubmit = (values: ForgotPasswordInput) => {
    forgotPasswordMutation.mutate(values);
  };

  // Show success state after email is sent
  if (emailSent) {
    return (
      <div className="space-y-6">
        <div className="space-y-1 text-left">
          <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
            Check your email
          </h2>
          <p className="text-sm text-muted-foreground">
            We&apos;ve sent a password reset code to{' '}
            <span className="font-medium text-foreground">
              {submittedEmail}
            </span>
            . Please check your inbox and use the code to reset your password.
          </p>
        </div>

        <div className="space-y-3">
          <Button
            onClick={() =>
              router.push(
                paths.auth.confirmResetPassword.getHref(submittedEmail),
              )
            }
            className="w-full"
          >
            Enter reset code
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setEmailSent(false);
              forgotPasswordMutation.reset();
            }}
            className="w-full"
          >
            Try a different email
          </Button>
        </div>

        <p className="pt-1 text-center text-xs text-muted-foreground">
          Remember your password?{' '}
          <Link
            href={paths.auth.signIn.getHref()}
            className="font-medium text-primary hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {forgotPasswordMutation.error && (
        <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {forgotPasswordMutation.error instanceof Error
            ? forgotPasswordMutation.error.message
            : 'Failed to send reset code. Please try again.'}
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
                    disabled={forgotPasswordMutation.isPending}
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
            disabled={forgotPasswordMutation.isPending}
          >
            {forgotPasswordMutation.isPending
              ? 'Sending...'
              : 'Send reset code'}
          </Button>
        </form>
      </Form>

      <p className="pt-1 text-center text-xs text-muted-foreground">
        Remember your password?{' '}
        <Link
          href={paths.auth.signIn.getHref()}
          className="font-medium text-primary hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
