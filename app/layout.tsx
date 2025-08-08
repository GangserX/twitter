import './globals.css';
import { ReactNode } from 'react';
import { SessionProvider } from './session-provider';
import NavBar from '../components/NavBar';

export const metadata = {
  title: 'Mini Twitter Clone',
  description: 'A minimal Twitter-like app built with Next.js'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-neutral-950 text-neutral-100 min-h-screen">
        <SessionProvider>
          <NavBar />
          <main className="max-w-xl mx-auto px-4 py-4">{children}</main>
        </SessionProvider>
      </body>
    </html>
  );
}
