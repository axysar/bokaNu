import type { Metadata } from 'next';
import { Fraunces, Figtree } from 'next/font/google';
import './globals.css';

const display = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const sans = Figtree({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'bokaNu — Book shared space, now',
  description:
    'Rooms, desks, equipment, vehicles, and parking — one calm place to book shared resources. No login.',
};

const NAV = [
  { href: '/', label: 'Assets' },
  { href: '/bookings', label: 'Bookings' },
  { href: '/calendar', label: 'Calendar' },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans text-ink-900 antialiased">
        <nav className="sticky top-0 z-50 border-b border-pine-900/5 bg-mist-50/75 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
            <a href="/" className="font-display text-2xl font-semibold tracking-tight text-ink-900">
              boka<span className="text-pine-600">Nu</span>
            </a>
            <div className="flex items-center gap-1 text-sm font-medium sm:gap-2">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-ink-600 transition-colors hover:bg-pine-50 hover:text-pine-800"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/stats"
                className="ml-1 hidden rounded-lg px-3 py-2 text-ink-600/70 transition-colors hover:bg-pine-50 hover:text-pine-800 sm:inline"
              >
                Stats
              </a>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
        <footer className="mt-24 border-t border-pine-900/5">
          <div className="mx-auto max-w-6xl px-6 py-10 text-center text-sm text-ink-600/70">
            bokaNu — book shared things without the whiteboard chaos
          </div>
        </footer>
      </body>
    </html>
  );
}
