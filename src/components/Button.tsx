import { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'danger' | 'ghost';

const styles: Record<Variant, string> = {
  primary:
    'bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:bg-[var(--color-primary-hover)] disabled:opacity-50',
  secondary:
    'bg-[var(--color-surface-solid)] text-[var(--color-text)] ring-1 ring-[var(--color-border)] hover:ring-pine-300',
  danger:
    'bg-[var(--color-danger)] text-white hover:bg-red-600 disabled:opacity-50',
  ghost:
    'bg-transparent text-[var(--color-text-muted)] ring-1 ring-[var(--color-border)] hover:bg-[var(--color-primary-soft)]',
};

export function Button({
  variant = 'primary',
  className = '',
  children,
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  children: ReactNode;
}) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-[var(--radius-md)] px-5 py-2.5 text-sm font-semibold transition-colors duration-[var(--motion-fast)] disabled:cursor-not-allowed ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
