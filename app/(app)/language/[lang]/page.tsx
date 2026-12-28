import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { IssueCard } from "@/components/IssueCard";
import { ListSkeleton } from "@/components/ListSkeleton";
import { LANGUAGE_NAMES, LANGUAGES, type Language } from "@/lib/filters";
import { getLanguageIssues } from "@/lib/github";

function isLanguage(value: string): value is Language {
  return (LANGUAGES as readonly string[]).includes(value);
}

// These six pages are built ahead of time and refreshed every hour.
export function generateStaticParams() {
  return LANGUAGES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps<"/language/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  const name = LANGUAGE_NAMES[lang];
  return {
    title: `Good first issues in ${name}`,
    description: `Open, unassigned beginner issues in ${name} projects on GitHub, refreshed every hour.`,
  };
}

export default function LanguagePage(props: PageProps<"/language/[lang]">) {
  return (
    <Suspense fallback={<ListSkeleton />}>
      <LanguageIssues params={props.params} />
    </Suspense>
  );
}

async function LanguageIssues({ params }: Pick<PageProps<"/language/[lang]">, "params">) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  const name = LANGUAGE_NAMES[lang];

  // No try/catch on purpose: this page is prerendered and cached for an hour, so a GitHub
  // failure must throw (error.tsx shows it, and the last good version keeps serving)
  // instead of being saved into the cached page.
  const result = await getLanguageIssues(lang);

  return (
    <div>
      <h1 className="text-2xl font-semibold">Good first issues in {name}</h1>
      <p className="mb-6 mt-1 text-sm text-zinc-400">Open and unassigned, updated in the last 30 days. Refreshed every hour.</p>
      <ul className="space-y-3">
        {result.items.map((issue) => (
          <li key={issue.id} className="h-[140px]">
            <IssueCard issue={issue} />
          </li>
        ))}
      </ul>
      <Link href={`/explore?lang=${lang}`} className="mt-6 inline-block text-emerald-400 hover:underline">
        Filter all {name} issues →
      </Link>
    </div>
  );
}
