import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <p className="font-display text-4xl font-semibold text-[var(--color-text)]">Page not found</p>
      <p className="mt-3 text-[var(--color-text-muted)]">
        That link doesn’t match anything on the board.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--color-on-primary)]"
      >
        Back to assets
      </Link>
    </div>
  );
}
