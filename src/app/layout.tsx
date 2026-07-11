import type { Metadata } from 'next';
import { Fraunces, Figtree } from 'next/font/google';
import { SiteNav } from '@/components/SiteNav';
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans text-ink-900 antialiased">
        <SiteNav />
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
