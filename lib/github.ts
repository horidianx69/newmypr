import "server-only";
import { cacheLife } from "next/cache";
import { buildQuery, DEFAULT_FILTERS, type Filters } from "./filters";
import type { Issue, Repo, SearchResult } from "./types";

const API = "https://api.github.com";
export const PER_PAGE = 100; // GitHub's maximum: 1,000 results in 10 requests instead of 34
export const MAX_RESULTS = 1000; // GitHub search never returns more than 1,000 results

export class GitHubError extends Error {
    constructor(
        message: string,
        public status: number,
    ) {
        super(message);
    }
}

// The token stays here, on the server. Without it GitHub allows 60 requests an hour.
async function gh<T>(path: string): Promise<T> {
    const headers: Record<string, string> = {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
    };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

    const res = await fetch(API + path, { headers });
    if (res.status === 403 || res.status === 429) {
        // GitHub has two limits: the hourly one, and a "secondary" one for too many requests at once.
        const { message = "" } = (await res.json().catch(() => ({}))) as { message?: string };
        const reason = message.includes("secondary") ? "GitHub asked us to slow down for a few minutes." : "GitHub rate limit reached.";
        throw new GitHubError(`${reason} Add GITHUB_TOKEN to .env.local if it is missing, or try again shortly.`, res.status);
    }
    if (res.status === 404) throw new GitHubError("Not found on GitHub.", 404);
    if (!res.ok) throw new GitHubError(`GitHub returned ${res.status}.`, res.status);
    return res.json() as Promise<T>;
}

// Search and keep only the fields the UI uses: GitHub sends ~40 fields per issue
// (including the full description), and all of it would otherwise go to the browser.
async function search(filters: Filters, page: number, perPage: number): Promise<SearchResult> {
    const q = encodeURIComponent(buildQuery(filters, new Date()));
    const data = await gh<SearchResult>(`/search/issues?q=${q}&sort=${filters.sort}&order=desc&per_page=${perPage}&page=${page}`);
    return { total_count: data.total_count, items: data.items.map(toIssue) };
}

function toIssue(i: Issue): Issue {
    return {
        id: i.id,
        number: i.number,
        title: i.title,
        html_url: i.html_url,
        repository_url: i.repository_url,
        comments: i.comments,
        created_at: i.created_at,
        updated_at: i.updated_at,
        labels: i.labels.map(({ id, name, color }) => ({ id, name, color })),
        user: i.user && { login: i.user.login, avatar_url: i.user.avatar_url },
    };
}

// Explore results: same filters within a few minutes cost one API call.
export async function searchIssues(filters: Filters, page: number): Promise<SearchResult> {
    "use cache";
    cacheLife("minutes");
    return search(filters, page, PER_PAGE);
}

// Language pages: refreshed every hour, so 100 visitors cost one API call.
export async function getLanguageIssues(lang: string): Promise<SearchResult> {
  "use cache";
  cacheLife("hours");
  return search({ ...DEFAULT_FILTERS, lang }, 1, 30);
}

export async function getRepo(fullName: string): Promise<Repo> {
  "use cache";
  cacheLife("hours");
  return gh<Repo>(`/repos/${fullName}`);
}

export async function getRepoIssues(fullName: string): Promise<SearchResult> {
  "use cache";
  cacheLife("minutes");
  return search({ ...DEFAULT_FILTERS, updated: "any", repo: fullName }, 1, 30);
}
