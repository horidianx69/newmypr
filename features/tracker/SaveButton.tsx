"use client";
import { useState } from "react";
import { addIssue, removeIssue } from "@/features/tracker/actions";
import { repoName, type Issue, type TrackedIssue } from "@/lib/types";

export function SaveButton({ issue }: { issue: Issue }) {
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function toggle() {
        const item: TrackedIssue = {
            id: issue.id,
            title: issue.title,
            url: issue.html_url,
            repo: repoName(issue),
            stage: "saved",
            note: "",
            savedAt: new Date().toISOString(),
        };
        const result = saved ? await removeIssue(issue.id) : await addIssue(item);
        if ("error" in result) {
            setError(result.error);
            return;
        }
        setError(null);
        setSaved(!saved);
    }

    return (
        <div className="shrink-0 text-right">
            <button
                type="button"
                onClick={toggle}
                aria-pressed={saved}
                className={`rounded-md border px-3 py-1 text-sm font-medium transition ${
                    saved ? "border-emerald-500 bg-emerald-500/15 text-emerald-300" : "border-zinc-700 text-zinc-300 hover:border-zinc-400"
                }`}
            >
                {saved ? "Saved" : "Save"}
            </button>
            {error && <p className="mt-1 text-xs text-red-300">{error}</p>}
        </div>
    );
}
