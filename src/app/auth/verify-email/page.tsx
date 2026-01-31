import { Suspense } from 'react';

import { VerifyEmailForm } from '@/features/auth/components';

function VerifyEmailContent() {
  return <VerifyEmailForm />;
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="animate-pulse">Loading...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
