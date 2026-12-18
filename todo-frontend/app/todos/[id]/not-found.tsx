import Link from 'next/link';

export default function TodoNotFound() {
  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">
      <h1 className="text-xl font-bold text-gray-900">Todo Not Found</h1>
      <p className="mt-2 text-sm text-gray-600">
        The todo you are looking for does not exist or may have an invalid ID.
      </p>
      <Link
        href="/todos"
        className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        &larr; Back to Todos
      </Link>
    </div>
  );
}
