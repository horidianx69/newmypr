import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { IssueCard } from "@/components/IssueCard";
import { ListSkeleton } from "@/components/ListSkeleton";
import { getRepo, getRepoIssues } from "@/lib/github";
import type { Repo } from "@/lib/types";

type Props = PageProps<"/repo/[owner]/[name]">;

function isNotFound(err: unknown) {
  return (err as { status?: number })?.status === 404;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { owner, name } = await params;
  try {
    const repo = await getRepo(`${owner}/${name}`);
    return { title: `${repo.full_name}: beginner issues`, description: repo.description ?? `Beginner-friendly issues in ${repo.full_name}.` };
  } catch {
    return { title: `${owner}/${name}` };
  }
}

export default function RepoPage(props: Props) {
  return (
    <Suspense fallback={<ListSkeleton rows={3} />}>
      <RepoDetails params={props.params} />
    </Suspense>
  );
}

async function RepoDetails({ params }: Pick<Props, "params">) {
  const { owner, name } = await params;
  const fullName = `${owner}/${name}`;
  let repo: Repo;
  try {
    repo = await getRepo(fullName);
  } catch (err) {
    if (isNotFound(err)) notFound();
    return <p className="text-red-300">{err instanceof Error ? err.message : "Could not load this repo."}</p>;
  }

  return (
    <div className="space-y-8">
      <header className="flex items-start gap-4">
        <Image src={repo.owner.avatar_url} alt="" width={56} height={56} className="rounded-lg" />
        <div>
          <h1 className="text-2xl font-semibold">
            <a href={repo.html_url} target="_blank" rel="noreferrer" className="hover:underline">
              {repo.full_name}
            </a>
          </h1>
          {repo.description && <p className="mt-1 text-zinc-400">{repo.description}</p>}
          <p className="mt-2 text-sm text-zinc-500">
            ★ {repo.stargazers_count.toLocaleString("en-US")} · {repo.forks_count.toLocaleString("en-US")} forks ·{" "}
            {repo.open_issues_count.toLocaleString("en-US")} open issues · last push {repo.pushed_at.slice(0, 10)}
          </p>
        </div>
      </header>
      <section>
        <h2 className="mb-3 text-lg font-semibold">Good first issues</h2>
        <Suspense fallback={<ListSkeleton rows={3} />}>
          <RepoIssues fullName={fullName} />
        </Suspense>
      </section>
    </div>
  );
}

async function RepoIssues({ fullName }: { fullName: string }) {
  let items;
  try {
    ({ items } = await getRepoIssues(fullName));
  } catch (err) {
    return <p className="text-red-300">{err instanceof Error ? err.message : "Could not load issues."}</p>;
  }
  if (!items.length) return <p className="text-zinc-400">No open, unassigned good first issues here right now.</p>;
  return (
    <ul className="space-y-3">
      {items.map((issue) => (
        <li key={issue.id} className="h-[140px]">
          <IssueCard issue={issue} />
        </li>
      ))}
    </ul>
  );
}
