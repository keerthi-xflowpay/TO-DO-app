export default function ViewTodoLoading() {
  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="h-5 w-28 animate-pulse rounded bg-gray-200" />
      <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6">
        <div className="h-7 w-2/3 animate-pulse rounded bg-gray-200" />
        <div className="h-5 w-20 animate-pulse rounded-full bg-gray-200" />
        <div className="h-16 w-full animate-pulse rounded bg-gray-200" />
      </div>
    </div>
  );
}
