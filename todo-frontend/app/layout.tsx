import type { Metadata } from 'next';
import QueryProvider from '@/providers/QueryProvider';
import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata: Metadata = {
  title: 'TodoApp',
  description: 'Next.js 15 & NestJS Todo Application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <QueryProvider>
          <Navbar />
          <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        </QueryProvider>
      </body>
    </html>
  );
}
