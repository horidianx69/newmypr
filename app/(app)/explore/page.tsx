import type { Metadata } from "next";
import { Suspense } from "react";
import { ExploreClient } from "@/features/explore/ExploreClient";
import { ListSkeleton } from "@/components/ListSkeleton";
import { parseFilters } from "@/lib/filters";
import { searchIssues } from "@/lib/github";
import type { SearchResult } from "@/lib/types";

export const metadata: Metadata = {
  title: "Explore issues",
  description: "Filter beginner-friendly GitHub issues by language, label and how recently they were updated.",
};

export default function ExplorePage(props: PageProps<"/explore">) {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold">Explore issues</h1>
      <Suspense fallback={<ListSkeleton />}>
        <ExploreResults searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}

// Reads the URL (runtime data), so it sits inside <Suspense>. The first page is fetched on the server.
async function ExploreResults({ searchParams }: Pick<PageProps<"/explore">, "searchParams">) {
  const filters = parseFilters(await searchParams);
  let first: SearchResult | null = null;
  let firstError: string | null = null;
  try {
    first = await searchIssues(filters, 1);
  } catch (err) {
    firstError = err instanceof Error ? err.message : "Could not load issues.";
  }
  return <ExploreClient filters={filters} first={first} firstError={firstError} />;
}
