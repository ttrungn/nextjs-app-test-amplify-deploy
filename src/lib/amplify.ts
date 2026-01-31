import { Amplify, type ResourcesConfig } from 'aws-amplify';
import { cognitoUserPoolsTokenProvider } from 'aws-amplify/auth/cognito';
import { CookieStorage } from 'aws-amplify/utils';

import { env } from '@/config';

// Build the Amplify configuration
const amplifyConfig: ResourcesConfig = {
  Auth: {
    Cognito: {
      userPoolId: env.NEXT_PUBLIC_AWS_COGNITO_USER_POOL_ID,
      userPoolClientId: env.NEXT_PUBLIC_AWS_COGNITO_POOL_CLIENT_ID,
    },
  },
};

Amplify.configure(amplifyConfig);

cognitoUserPoolsTokenProvider.setKeyValueStorage(
  new CookieStorage({
    sameSite: 'none',
    secure: true,
    path: '/',
  }),
);
