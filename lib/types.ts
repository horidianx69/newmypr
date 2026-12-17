export interface Label {
  id: number;
  name: string;
  color: string;
}

export interface Issue {
  id: number;
  number: number;
  title: string;
  html_url: string;
  repository_url: string;
  comments: number;
  labels: Label[];
  user: { login: string } | null;
}

export type Stage = "saved" | "working" | "pr-opened" | "merged";

export interface TrackedIssue {
  id: number;
  title: string;
  url: string;
  repo: string;
  stage: Stage;
  note: string;
  savedAt: string;
}

export function repoName(issue: Issue): string {
  return issue.repository_url.replace("https://api.github.com/repos/", "");
}
