"use client";
import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { FilterPanel } from "@/features/explore/FilterPanel";
import { IssueList } from "@/features/explore/IssueList";
import { toQueryString, type Filters } from "@/lib/filters";
import type { SearchResult } from "@/lib/types";

interface Props {
  filters: Filters;
  first: SearchResult | null;
  firstError: string | null;
}

export function ExploreClient({ filters, first, firstError }: Props) {
  const router = useRouter();
  const query = toQueryString(filters);

  // Filters live in the URL, so a search can be shared as a link.
  const apply = useCallback(
    (next: Filters) => {
      const nextQuery = toQueryString(next);
      if (nextQuery === query) return;
      router.replace(`/explore?${nextQuery}`, { scroll: false });
    },
    [query, router],
  );

  return (
    <div className="grid gap-8 md:grid-cols-[240px_1fr]">
      <FilterPanel initial={filters} onApply={apply} />
      <section>
        {firstError || !first ? (
          <p className="rounded-lg border border-red-900 bg-red-950/40 p-6 text-red-200">{firstError ?? "Could not load issues."}</p>
        ) : (
          <IssueList key={query} first={first} />
        )}
      </section>
    </div>
  );
}
