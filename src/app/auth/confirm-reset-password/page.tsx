import { Suspense } from 'react';

import { ConfirmResetPasswordForm } from '@/features/auth/components';

function ConfirmResetPasswordContent() {
  return <ConfirmResetPasswordForm />;
}

export default function ConfirmResetPasswordPage() {
  return (
    <Suspense fallback={<div className="animate-pulse">Loading...</div>}>
      <ConfirmResetPasswordContent />
    </Suspense>
  );
}
