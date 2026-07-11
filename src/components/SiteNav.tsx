'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV = [
  { href: '/', label: 'Assets' },
  { href: '/bookings', label: 'Bookings' },
  { href: '/calendar', label: 'Calendar' },
  { href: '/why', label: 'Why', subtle: true },
  { href: '/stats', label: 'Stats', subtle: true },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-pine-900/5 bg-mist-50/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="font-display text-2xl font-semibold tracking-tight text-ink-900">
          boka<span className="text-pine-600">Nu</span>
        </Link>
        <div className="flex items-center gap-1 text-sm font-medium sm:gap-2">
          {NAV.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`rounded-lg px-3 py-2 transition-colors ${
                  active
                    ? 'bg-pine-50 text-pine-800'
                    : item.subtle
                      ? 'hidden text-ink-600/70 hover:bg-pine-50 hover:text-pine-800 sm:inline'
                      : 'text-ink-600 hover:bg-pine-50 hover:text-pine-800'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
