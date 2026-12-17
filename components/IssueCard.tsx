import { repoName, type Issue } from "@/lib/types";
import { LabelChip } from "@/components/LabelChip";

interface IssueCardProps {
  issue: Issue;
  onSave: (issue: Issue) => void;
}

export function IssueCard({ issue, onSave }: IssueCardProps) {
  return (
    <article className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4">
      <p className="text-xs text-zinc-400">{repoName(issue)}</p>
      <a href={issue.html_url} target="_blank" rel="noreferrer" className="font-medium text-zinc-100 hover:underline">
        {issue.title}
      </a>
      <div className="mt-2 flex items-center gap-2">
        {issue.labels.map((label) => (
          <LabelChip key={label.id} label={label} />
        ))}
      </div>
      <button onClick={() => onSave(issue)} className="mt-3 rounded-md border border-zinc-700 px-3 py-1 text-sm">
        Save
      </button>
    </article>
  );
}
