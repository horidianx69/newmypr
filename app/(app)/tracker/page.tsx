import type { Metadata } from "next";
import { Suspense } from "react";
import { ListSkeleton } from "@/components/ListSkeleton";
import { NotesForm } from "@/features/tracker/NotesForm";
import { getViewer } from "@/lib/auth";
import { getTracker } from "@/lib/tracker";

export const metadata: Metadata = { title: "My tracker", robots: { index: false } };

export default function TrackerPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">My tracker</h1>
      <Suspense fallback={<ListSkeleton rows={3} />}>
        <TrackerList />
      </Suspense>
    </div>
  );
}


async function TrackerList() {
  const user = await getViewer();
  if (!user) return null;
  const items = await getTracker(user.id);
  if (!items.length) return <p className="text-zinc-400">Nothing saved yet. Press Save on an issue in Explore.</p>;

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.id} className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
          <p className="text-xs text-zinc-500">
            {item.repo} · saved {item.savedAt.slice(0, 10)}
          </p>
          <a href={item.url} target="_blank" rel="noreferrer" className="font-medium hover:underline">
            {item.title}
          </a>
          <NotesForm item={item} />
        </li>
      ))}
    </ul>
  );
}
