import type { Metadata } from 'next';
import Link from 'next/link';
import QueryProvider from '@/providers/QueryProvider';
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
          <header className="border-b border-gray-200 bg-white">
            <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
              <Link
                href="/todos"
                className="text-xl font-bold text-indigo-600 hover:text-indigo-700"
              >
                TodoApp
              </Link>
              <div className="flex items-center gap-4">
                <Link
                  href="/todos"
                  className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                >
                  Todos
                </Link>
              </div>
            </nav>
          </header>

          <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        </QueryProvider>
      </body>
    </html>
  );
}
