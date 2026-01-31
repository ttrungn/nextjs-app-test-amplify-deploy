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
import { GoogleIcon } from '@/components/ui/icon';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { paths } from '@/config';
import {
  useLogin,
  loginInputSchema,
  type LoginInput,
  loginWithGoogle,
} from '@/lib/auth';

export function SignInForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo =
    searchParams.get('redirectTo') || paths.app.settings.profile.getHref();

  const form = useForm<LoginInput>({
    resolver: zodResolver(loginInputSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const loginMutation = useLogin({
    onSuccess: () => {
      router.push(redirectTo);
    },
  });

  const onSubmit = (values: LoginInput) => {
    loginMutation.mutate(values);
  };

  const handleGoogleSignIn = async () => {
    try {
      await loginWithGoogle();
    } catch (error) {
      console.error('Google sign-in error:', error);
    }
  };

  return (
    <div className="space-y-6">
      {loginMutation.error && (
        <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {loginMutation.error instanceof Error
            ? loginMutation.error.message
            : 'Login failed. Please try again.'}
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
                    disabled={loginMutation.isPending}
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
                    autoComplete="current-password"
                    disabled={loginMutation.isPending}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                className="h-3.5 w-3.5 rounded border-border bg-background text-primary focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              />
              <span>Remember me</span>
            </label>
            <Link
              href={paths.auth.resetPassword.getHref()}
              className="text-xs font-medium text-primary hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <Button
            type="submit"
            className="w-full text-sm font-semibold"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending ? 'Signing in...' : 'Sign in'}
          </Button>

          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <Separator className="flex-1" />
              <span>OR</span>
              <Separator className="flex-1" />
            </div>

            <Button
              type="button"
              onClick={handleGoogleSignIn}
              variant="outline"
              disabled={loginMutation.isPending}
              className="flex w-full items-center justify-center gap-2 border-border bg-background text-foreground hover:bg-accent hover:text-accent-foreground"
            >
              <GoogleIcon className="h-4 w-4" />
              <span className="text-sm font-medium">Sign in with Google</span>
            </Button>
          </div>
        </form>
      </Form>

      <p className="pt-1 text-center text-xs text-muted-foreground">
        Don&apos;t have an account?{' '}
        <Link
          href={paths.auth.signUp.getHref()}
          className="font-medium text-primary hover:underline"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
