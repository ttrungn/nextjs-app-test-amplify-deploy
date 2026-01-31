import { z } from 'zod';

// Environment variable schema
const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string(),
  NEXT_PUBLIC_APP_URL: z.string(),
  NEXT_PUBLIC_AWS_COGNITO_USER_POOL_ID: z.string(),
  NEXT_PUBLIC_AWS_COGNITO_POOL_CLIENT_ID: z.string(),
  // Optional OAuth config for social login
  NEXT_PUBLIC_AWS_COGNITO_DOMAIN: z.string().optional(),
  NEXT_PUBLIC_AWS_COGNITO_REDIRECT_SIGN_IN: z.string().optional(),
  NEXT_PUBLIC_AWS_COGNITO_REDIRECT_SIGN_OUT: z.string().optional(),
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),
});

// Parse and validate environment variables
const parseEnv = () => {
  const parsed = envSchema.safeParse({
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_AWS_COGNITO_USER_POOL_ID:
      process.env.NEXT_PUBLIC_AWS_COGNITO_USER_POOL_ID,
    NEXT_PUBLIC_AWS_COGNITO_POOL_CLIENT_ID:
      process.env.NEXT_PUBLIC_AWS_COGNITO_POOL_CLIENT_ID,
    NEXT_PUBLIC_AWS_COGNITO_DOMAIN: process.env.NEXT_PUBLIC_AWS_COGNITO_DOMAIN,
    NEXT_PUBLIC_AWS_COGNITO_REDIRECT_SIGN_IN:
      process.env.NEXT_PUBLIC_AWS_COGNITO_REDIRECT_SIGN_IN,
    NEXT_PUBLIC_AWS_COGNITO_REDIRECT_SIGN_OUT:
      process.env.NEXT_PUBLIC_AWS_COGNITO_REDIRECT_SIGN_OUT,
    NODE_ENV: process.env.NODE_ENV,
  });

  if (!parsed.success) {
    console.error(
      'Invalid environment variables:',
      parsed.error.flatten().fieldErrors,
    );
    throw new Error('Invalid environment variables');
  }

  return parsed.data;
};

export const env = parseEnv();
