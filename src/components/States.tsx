import Link from 'next/link';
import { ReactNode } from 'react';
import { Button } from './Button';

export function EmptyState({
  title,
  body,
  actionHref,
  actionLabel,
}: {
  title: string;
  body: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div
      className="rounded-[var(--radius-lg)] bg-[var(--color-surface)] px-6 py-16 text-center shadow-[var(--shadow-soft)] ring-1 ring-[var(--color-border)]"
      role="status"
    >
      <p className="font-display text-2xl font-semibold text-[var(--color-text)]">{title}</p>
      <p className="mx-auto mt-2 max-w-sm text-[var(--color-text-muted)]">{body}</p>
      {actionHref && actionLabel ? (
        <div className="mt-6">
          <Link href={actionHref}>
            <Button>{actionLabel}</Button>
          </Link>
        </div>
      ) : null}
    </div>
  );
}

export function LoadingBlock({ label = 'Loading…' }: { label?: string }) {
  return (
    <div className="space-y-3" role="status" aria-live="polite" aria-label={label}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="h-16 animate-pulse rounded-[var(--radius-lg)] bg-[var(--color-primary-soft)]"
          style={{ animationDelay: `${i * 80}ms` }}
        />
      ))}
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function InlineAlert({
  tone = 'caution',
  children,
}: {
  tone?: 'caution' | 'danger' | 'info';
  children: ReactNode;
}) {
  const map = {
    caution: 'bg-[var(--color-caution-soft)] text-[var(--color-caution)] ring-amber-100',
    danger: 'bg-[var(--color-danger-soft)] text-[var(--color-danger)] ring-red-100',
    info: 'bg-[var(--color-primary-soft)] text-[var(--color-primary-mid)] ring-pine-100',
  };
  return (
    <div className={`rounded-[var(--radius-md)] px-4 py-3 text-sm ring-1 ${map[tone]}`} role="alert">
      {children}
    </div>
  );
}
