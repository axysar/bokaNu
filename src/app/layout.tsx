import type { Metadata } from 'next';
import { Fraunces, Figtree } from 'next/font/google';
import { SiteNav } from '@/components/SiteNav';
import { AppShell } from '@/components/AppShell';
import { messaging } from '@/lib/brand';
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
  title: {
    default: 'bokaNu — Book shared space, now',
    template: '%s · bokaNu',
  },
  description: messaging.oneLiner,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans text-[var(--color-text)] antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteNav />
        <main id="main" className="mx-auto max-w-6xl px-6 py-10">
          <AppShell>{children}</AppShell>
        </main>
        <footer className="mt-24 border-t border-[var(--color-border)]">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-6 py-10 text-center text-sm text-[var(--color-text-muted)] sm:flex-row sm:justify-between sm:text-left">
            <p>bokaNu — book shared things without the whiteboard chaos</p>
            <a href="/why" className="font-medium text-pine-700 underline-offset-4 hover:underline">
              Why bokaNu
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
