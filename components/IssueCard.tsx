import Link from "next/link";
import { LabelChip } from "@/components/LabelChip";
import { repoName, type Issue } from "@/lib/types";

interface IssueCardProps {
  issue: Issue;
  onSave?: (issue: Issue) => void;
}

export function IssueCard({ issue, onSave }: IssueCardProps) {
  const repo = repoName(issue);
  return (
    <article className="flex h-full flex-col justify-between rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link href={`/repo/${repo}`} className="text-xs text-zinc-400 hover:text-zinc-200">
            {repo}
          </Link>
          <a href={issue.html_url} target="_blank" rel="noreferrer" className="mt-0.5 line-clamp-2 font-medium text-zinc-100 hover:underline">
            {issue.title}
          </a>
        </div>
        {onSave && (
          <button type="button" onClick={() => onSave(issue)} className="shrink-0 rounded-md border border-zinc-700 px-3 py-1 text-sm">
            Save
          </button>
        )}
      </div>
      <div className="mt-2 flex items-center gap-2 overflow-hidden">
        {issue.labels.slice(0, 3).map((label) => (
          <LabelChip key={label.id} label={label} />
        ))}
        <span className="ml-auto shrink-0 text-xs text-zinc-500">
          {issue.comments} comments · updated {issue.updated_at.slice(0, 10)}
        </span>
      </div>
    </article>
  );
}
