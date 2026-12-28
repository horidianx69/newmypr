"use client";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  const message = error instanceof Error ? error.message : "Unexpected error.";
  return (
    <div className="py-20 text-center">
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="mt-2 text-zinc-400">{message}</p>
      <button type="button" onClick={() => retry()} className="mt-4 rounded-md border border-zinc-700 px-4 py-2 text-sm">
        Try again
      </button>
    </div>
  );
}
