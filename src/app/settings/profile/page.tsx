'use client';

import { useUser } from '@/lib/auth';
import { User } from '@/types/api';

const formatValue = (value: unknown) => {
  if (Array.isArray(value)) return value.join(', ');
  if (value === null || value === undefined) return '-';
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
};

const UserDetails = ({ user }: { user: User }) => {
  return (
    <div className="space-y-4">
      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {Object.entries(user).map(([key, value]) => (
          <div key={key} className="rounded border border-gray-200 p-3">
            <dt className="text-xs font-medium uppercase text-gray-500">
              {key}
            </dt>
            <dd className="mt-1 break-words text-sm text-gray-900">
              {formatValue(value)}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default function ProfilePage() {
  const { data, isLoading, error } = useUser();
  const user = data as User | undefined;

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold">User Profile</h1>
        <p className="text-sm text-gray-600">
          Profile page using <span className="font-medium">getUser()</span>
        </p>
      </header>

      {isLoading && <p className="text-sm text-gray-600">Loading user…</p>}
      {error && <p className="text-sm text-red-600">Failed to load user.</p>}
      {!isLoading && !error && !user && (
        <p className="text-sm text-gray-600">
          Cannot get your profile right now. Please try again later.
        </p>
      )}

      {user && <UserDetails user={user} />}
    </main>
  );
}
