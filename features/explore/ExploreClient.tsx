"use client";
import { useState } from "react";
import { IssueCard } from "@/components/IssueCard";
import type { Issue, SearchResult } from "@/lib/types";

interface Props {
  first: SearchResult | null;
  firstError: string | null;
}

export function ExploreClient({ first, firstError }: Props) {
  const [saved, setSaved] = useState<Issue[]>([]);

  function handleSave(issue: Issue) {
    setSaved((current) => [...current, issue]);
  }

  if (firstError || !first) {
    return <p className="rounded-lg border border-red-900 bg-red-950/40 p-6 text-red-200">{firstError ?? "Could not load issues."}</p>;
  }

  return (
    <section>
      <p className="mb-3 text-sm text-zinc-400">
        {first.total_count.toLocaleString("en-US")} issues found · {saved.length} saved
      </p>
      <ul className="space-y-3">
        {first.items.map((issue) => (
          <li key={issue.id} className="h-[140px]">
            <IssueCard issue={issue} onSave={handleSave} />
          </li>
        ))}
      </ul>
    </section>
  );
}
