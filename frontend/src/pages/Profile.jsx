import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user } = useAuth();

  const initials = user?.fullName
    ? user.fullName
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'U';

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="animate-fade-up overflow-hidden rounded-3xl border border-[var(--color-border-subtle)] bg-white shadow-xs">
        <div className="h-28 bg-[var(--color-forest)]" />
        <div className="px-8 pb-8">
          <div className="-mt-12 flex items-end justify-between">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-[var(--color-sage)] text-2xl font-bold text-[var(--color-forest)] shadow-sm">
              {initials}
            </div>
            <span className="rounded-full bg-[var(--color-terracotta)]/15 px-3.5 py-1 text-xs font-semibold text-[var(--color-terracotta)]">
              {user?.role}
            </span>
          </div>

          <h1 className="mt-5 text-2xl font-bold text-[var(--color-ink)]">{user?.fullName}</h1>
          <p className="text-sm text-[var(--color-muted)]">{user?.email}</p>

          <div className="mt-8 grid gap-4 border-t border-[var(--color-border-subtle)] pt-6 sm:grid-cols-2">
            <div className="rounded-xl bg-[var(--color-canvas)] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Account ID
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--color-ink)]">
                #{user?.userId}
              </p>
            </div>
            <div className="rounded-xl bg-[var(--color-canvas)] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Access Level
              </p>
              <p className="mt-1 text-sm font-semibold text-[var(--color-ink)]">
                {user?.role === 'Admin' ? 'Full Read & Write Access' : 'Read-Only Directory Access'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}