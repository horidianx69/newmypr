"use client";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { saveNote } from "@/features/tracker/actions";
import type { TrackedIssue } from "@/lib/types";

function SaveNoteButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="rounded border border-zinc-700 px-2 py-0.5 text-xs disabled:opacity-50">
      {pending ? "Saving…" : "Save note"}
    </button>
  );
}

export function NotesForm({ item }: { item: TrackedIssue }) {
  const [state, formAction] = useActionState(saveNote, { ok: true });

  return (
    <form action={formAction} className="mt-2 space-y-1">
      <input type="hidden" name="id" value={item.id} />
      <textarea
        name="note"
        defaultValue={item.note}
        placeholder="Notes…"
        maxLength={2000}
        rows={2}
        className="w-full resize-none rounded border border-zinc-800 bg-zinc-950 p-1.5 text-xs"
      />
      <div className="flex items-center gap-2">
        <SaveNoteButton />
        {item.note && <span className="truncate text-xs text-zinc-500">Saved: {item.note}</span>}
      </div>
      {"error" in state && <p className="text-xs text-red-300">{state.error}</p>}
    </form>
  );
}
