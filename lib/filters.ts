export const LANGUAGES = ["typescript", "javascript", "python", "go", "rust", "java"] as const;
export type Language = (typeof LANGUAGES)[number];
export const LANGUAGE_NAMES: Record<Language, string> = {
  typescript: "TypeScript",
  javascript: "JavaScript",
  python: "Python",
  go: "Go",
  rust: "Rust",
  java: "Java",
};
export const LABEL_OPTIONS = ["good first issue", "help wanted", "documentation", "beginner", "easy"];

export type Updated = "7" | "30" | "365" | "any";
export type Sort = "created" | "updated" | "comments";

export interface Filters {
  q: string;
  lang: string;
  labels: string[];
  unassigned: boolean;
  updated: Updated;
  sort: Sort;
  repo?: string; // only set by the repo page, never by the URL
}

export const DEFAULT_FILTERS: Filters = {
  q: "",
  lang: "",
  labels: ["good first issue"],
  unassigned: true,
  updated: "30",
  sort: "created",
};

type Params = Record<string, string | string[] | undefined>;

function one(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function pick<T extends string>(value: string | undefined, allowed: readonly T[], fallback: T): T {
  return allowed.includes(value as T) ? (value as T) : fallback;
}

export function parseFilters(params: Params): Filters {
  const labels = one(params.labels);
  return {
    q: one(params.q) ?? "",
    lang: pick(one(params.lang), ["", ...LANGUAGES], ""),
    labels: labels === undefined ? DEFAULT_FILTERS.labels : labels.split(",").filter((l) => LABEL_OPTIONS.includes(l)),
    unassigned: one(params.unassigned) !== "0",
    updated: pick(one(params.updated), ["7", "30", "365", "any"], DEFAULT_FILTERS.updated),
    sort: pick(one(params.sort), ["created", "updated", "comments"], DEFAULT_FILTERS.sort),
  };
}

export function toQueryString(f: Filters): string {
  const p = new URLSearchParams();
  if (f.q.trim()) p.set("q", f.q.trim());
  if (f.lang) p.set("lang", f.lang);
  p.set("labels", f.labels.join(","));
  if (!f.unassigned) p.set("unassigned", "0");
  if (f.updated !== DEFAULT_FILTERS.updated) p.set("updated", f.updated);
  if (f.sort !== DEFAULT_FILTERS.sort) p.set("sort", f.sort);
  return p.toString();
}

export function buildQuery(f: Filters, now: Date): string {
  const parts = [f.q.trim(), "is:issue", "is:open", "archived:false"];
  if (f.labels.length) parts.push(`label:${f.labels.map((l) => `"${l}"`).join(",")}`);
  if (f.lang) parts.push(`language:${f.lang}`);
  if (f.repo) parts.push(`repo:${f.repo}`);
  if (f.unassigned) parts.push("no:assignee");
  if (f.updated !== "any") {
    const since = new Date(now.getTime() - Number(f.updated) * 86_400_000);
    parts.push(`updated:>=${since.toISOString().slice(0, 10)}`);
  }
  return parts.filter(Boolean).join(" ");
}
