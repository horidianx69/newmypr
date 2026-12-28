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
  repository_url: string; // https://api.github.com/repos/{owner}/{name}
  comments: number;
  created_at: string;
  updated_at: string;
  labels: Label[];
  user: { login: string; avatar_url: string } | null;
}

export interface SearchResult {
  total_count: number;
  items: Issue[];
}

export interface Repo {
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  language: string | null;
  topics?: string[];
  pushed_at: string;
  owner: { login: string; avatar_url: string };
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
