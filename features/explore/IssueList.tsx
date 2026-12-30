"use client";
import { useMemo, useState } from "react";
import { IssueCard } from "@/components/IssueCard";
import type { SearchResult } from "@/lib/types";

export function IssueList({ first }: { first: SearchResult }) {
  const items = first.items;
  const [find, setFind] = useState("");

  const visible = useMemo(() => {
    const term = find.trim().toLowerCase();
    return term ? items.filter((i) => i.title.toLowerCase().includes(term)) : items;
  }, [items, find]);

  // Which labels show up most in what is loaded.
  const topLabels = useMemo(() => {
    const counts = new Map<string, number>();
    for (const issue of items) {
      for (const l of issue.labels) counts.set(l.name, (counts.get(l.name) ?? 0) + 1);
    }
    return [...counts].sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [items]);

  if (items.length === 0) {
    return (
      <p className="rounded-lg border border-zinc-800 p-8 text-center text-zinc-400">
        No issues match these filters. Try a longer time range or fewer labels.
      </p>
    );
  }

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-400">
        <span>
          {first.total_count.toLocaleString("en-US")} issues found · {items.length} loaded
        </span>
        {topLabels.map(([name, count]) => (
          <span key={name} className="text-xs">
            {name} <span className="text-zinc-600">{count}</span>
          </span>
        ))}
        <input
          value={find}
          onChange={(e) => setFind(e.target.value)}
          placeholder="Find in loaded results"
          className="ml-auto w-52 rounded-md border border-zinc-700 bg-zinc-900 px-2 py-1 text-xs"
        />
      </div>
      <ul className="h-[660px] space-y-3 overflow-y-auto pr-1">
        {visible.map((issue) => (
          <li key={issue.id} className="h-[140px]">
            <IssueCard issue={issue} />
          </li>
        ))}
      </ul>
    </div>
  );
}
