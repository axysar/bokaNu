import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'bokaNu — Book Anything',
  description: 'Multi-asset booking platform. Rooms, desks, equipment, vehicles. No login needed.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900 antialiased`}>
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <a href="/" className="font-extrabold text-xl tracking-tight">
              boka<span className="text-brand-600">Nu</span>
            </a>
            <div className="flex items-center gap-6 text-sm font-medium">
              <a href="/" className="text-gray-500 hover:text-gray-900 transition-colors">Assets</a>
              <a href="/bookings" className="text-gray-500 hover:text-gray-900 transition-colors">Bookings</a>
              <a href="/calendar" className="text-gray-500 hover:text-gray-900 transition-colors">Calendar</a>
              <a href="/stats" className="text-gray-500 hover:text-gray-900 transition-colors">Stats</a>
            </div>
          </div>
        </nav>
        <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>
        <footer className="border-t border-gray-100 mt-20">
          <div className="max-w-6xl mx-auto px-6 py-8 text-center text-sm text-gray-400">
            bokaNu — Built by Akshay Sarode
          </div>
        </footer>
      </body>
    </html>
  );
}
