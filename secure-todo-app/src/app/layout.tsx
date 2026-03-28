import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Secure Todo App',
  description: 'Encrypted todo app built with Next.js, TypeScript, Drizzle, and SQLite.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
