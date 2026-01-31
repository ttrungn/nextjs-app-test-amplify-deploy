'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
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
import { GoogleIcon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { paths } from '@/config';
import {
  useRegister,
  registerInputSchema,
  type RegisterInput,
  loginWithGoogle,
} from '@/lib/auth';

export function SignUpForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo =
    searchParams.get('redirectTo') || paths.app.settings.profile.getHref();
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);

  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerInputSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
    },
  });

  const registerMutation = useRegister({
    onSuccess: (result) => {
      if (result.nextStep === 'CONFIRM_SIGN_UP') {
        // User needs to verify email
        setRegisteredEmail(form.getValues('email'));
        router.push(paths.auth.verifyEmail.getHref(form.getValues('email')));
      } else if (result.isSignUpComplete) {
        // Registration complete, redirect
        router.push(redirectTo);
      }
    },
  });

  const onSubmit = (values: RegisterInput) => {
    registerMutation.mutate(values);
  };

  const handleGoogleSignUp = async () => {
    try {
      await loginWithGoogle();
    } catch (error) {
      console.error('Google sign-up error:', error);
    }
  };

  // Show success message if registration requires email verification
  if (registeredEmail) {
    return (
      <div className="space-y-6">
        <div className="space-y-1 text-left">
          <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
            Check your email
          </h2>
          <p className="text-sm text-muted-foreground">
            We&apos;ve sent a verification code to{' '}
            <span className="font-medium text-foreground">
              {registeredEmail}
            </span>
            . Please check your inbox and enter the code to complete
            registration.
          </p>
        </div>
        <Button
          onClick={() =>
            router.push(paths.auth.verifyEmail.getHref(registeredEmail))
          }
          className="w-full"
        >
          Enter verification code
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {registerMutation.error && (
        <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {registerMutation.error instanceof Error
            ? registerMutation.error.message
            : 'Registration failed. Please try again.'}
        </div>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            name="fullName"
            control={form.control}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full name</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="John Doe"
                    autoComplete="name"
                    disabled={registerMutation.isPending}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name="email"
            control={form.control}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    disabled={registerMutation.isPending}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name="password"
            control={form.control}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    autoComplete="new-password"
                    disabled={registerMutation.isPending}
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
            disabled={registerMutation.isPending}
          >
            {registerMutation.isPending
              ? 'Creating account...'
              : 'Create account'}
          </Button>

          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <Separator className="flex-1" />
              <span>OR CONTINUE WITH</span>
              <Separator className="flex-1" />
            </div>

            <Button
              type="button"
              onClick={handleGoogleSignUp}
              variant="outline"
              disabled={registerMutation.isPending}
              className="flex w-full items-center justify-center gap-2 border-border bg-background text-foreground hover:bg-accent hover:text-accent-foreground"
            >
              <GoogleIcon className="h-4 w-4" />
              <span className="text-sm font-medium">Sign up with Google</span>
            </Button>
          </div>
        </form>
      </Form>

      <p className="pt-1 text-center text-xs text-muted-foreground">
        Already have an account?{' '}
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
