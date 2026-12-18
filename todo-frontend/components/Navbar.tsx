'use client';

import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';

function getInitials(name?: string | null, email?: string | null): string {
  const source = name || email || 'U';
  const parts = source.trim().split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export default function Navbar() {
  const { data: session, status } = useSession();
  const isAuthenticated = status === 'authenticated' && Boolean(session);

  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <Link
          href={isAuthenticated ? '/todos' : '/auth/signin'}
          className="text-xl font-bold text-indigo-600 hover:text-indigo-700"
        >
          TodoApp
        </Link>

        {isAuthenticated ? (
          <div className="flex items-center gap-3">
            <Link
              href="/todos"
              className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              Todos
            </Link>

            <span
              title={session.user?.email || session.user?.name || 'Signed in'}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white"
            >
              {getInitials(session.user?.name, session.user?.email)}
            </span>

            <button
              type="button"
              onClick={() => signOut({ callbackUrl: '/auth/signin' })}
              className="rounded-md bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <Link
            href="/auth/signin"
            className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Sign In
          </Link>
        )}
      </nav>
    </header>
  );
}
