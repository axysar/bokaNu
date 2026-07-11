'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV = [
  { href: '/', label: 'Assets' },
  { href: '/bookings', label: 'Bookings' },
  { href: '/calendar', label: 'Calendar' },
  { href: '/stats', label: 'Stats' },
  { href: '/why', label: 'Why' },
];

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const linkClass = (href: string) => {
    const active =
      href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
    return `rounded-lg px-3 py-2 transition-colors ${
      active
        ? 'bg-pine-50 text-pine-800'
        : 'text-[var(--color-text-muted)] hover:bg-pine-50 hover:text-pine-800'
    }`;
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-pine-900/5 bg-mist-50/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="font-display text-2xl font-semibold tracking-tight text-[var(--color-text)]">
          boka<span className="text-pine-600">Nu</span>
        </Link>

        <div className="hidden items-center gap-1 text-sm font-medium md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                (item.href === '/' ? pathname === '/' : pathname.startsWith(item.href))
                  ? 'page'
                  : undefined
              }
              className={linkClass(item.href)}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          className="rounded-lg px-3 py-2 text-sm font-semibold text-pine-800 ring-1 ring-[var(--color-border)] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-[var(--color-border)] px-6 py-3 md:hidden">
          <div className="flex flex-col gap-1 text-sm font-medium">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={linkClass(item.href)}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </nav>
  );
}
