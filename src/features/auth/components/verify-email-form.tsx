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
  useConfirmSignUp,
  useResendVerificationCode,
  confirmSignUpInputSchema,
  type ConfirmSignUpInput,
} from '@/lib/auth';

export function VerifyEmailForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailFromParams = searchParams.get('email') || '';

  const form = useForm<ConfirmSignUpInput>({
    resolver: zodResolver(confirmSignUpInputSchema),
    defaultValues: {
      email: emailFromParams,
      code: '',
    },
  });

  const confirmMutation = useConfirmSignUp({
    onSuccess: () => {
      router.push(paths.auth.signIn.getHref());
    },
  });

  const resendMutation = useResendVerificationCode({
    onSuccess: () => {
      // Could show a toast notification here
    },
  });

  const onSubmit = (values: ConfirmSignUpInput) => {
    confirmMutation.mutate(values);
  };

  const handleResendCode = () => {
    const email = form.getValues('email');
    if (email) {
      resendMutation.mutate(email);
    }
  };

  return (
    <div className="space-y-6">
      {confirmMutation.error && (
        <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {confirmMutation.error instanceof Error
            ? confirmMutation.error.message
            : 'Verification failed. Please try again.'}
        </div>
      )}

      {resendMutation.isSuccess && (
        <div className="rounded-md bg-primary/10 p-3 text-sm text-primary">
          Verification code resent successfully!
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

          <Button
            type="submit"
            className="w-full text-sm font-semibold"
            disabled={confirmMutation.isPending}
          >
            {confirmMutation.isPending ? 'Verifying...' : 'Verify email'}
          </Button>
        </form>
      </Form>

      <div className="space-y-3">
        <p className="text-center text-xs text-muted-foreground">
          Didn&apos;t receive a code?{' '}
          <button
            type="button"
            onClick={handleResendCode}
            disabled={resendMutation.isPending}
            className="font-medium text-primary hover:underline disabled:opacity-50"
          >
            {resendMutation.isPending ? 'Sending...' : 'Resend code'}
          </button>
        </p>

        <p className="text-center text-xs text-muted-foreground">
          Already verified?{' '}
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
