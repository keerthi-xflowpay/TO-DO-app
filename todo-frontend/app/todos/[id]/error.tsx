'use client';

import Link from 'next/link';

export default function ViewTodoError({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
      <h2 className="text-lg font-semibold">Unable to load todo</h2>
      <p className="mt-1 text-sm">{error.message}</p>
      <div className="mt-4 flex gap-3">
        <button
          onClick={reset}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          Try Again
        </button>
        <Link
          href="/todos"
          className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          Back to Todos
        </Link>
      </div>
    </div>
  );
}
