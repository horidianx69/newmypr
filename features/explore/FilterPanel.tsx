"use client";
import { useEffect, useReducer, useRef, useState } from "react";
import { SearchInput } from "@/features/explore/SearchInput";
import { DEFAULT_FILTERS, LABEL_OPTIONS, LANGUAGE_NAMES, LANGUAGES, type Filters, type Sort, type Updated } from "@/lib/filters";

type Action = { type: "q"; value: string }
  | { type: "lang"; value: string }
  | { type: "label"; value: string }
  | { type: "unassigned"; value: boolean }
  | { type: "updated"; value: Updated }
  | { type: "sort"; value: Sort }
  | { type: "reset" };

function reducer(state: Filters, action: Action): Filters {
  switch (action.type) {
    case "q":
      return { ...state, q: action.value };
    case "lang":
      return { ...state, lang: action.value };
    case "unassigned":
      return { ...state, unassigned: action.value };
    case "updated":
      return { ...state, updated: action.value };
    case "sort":
      return { ...state, sort: action.value };
    case "label":
      return {
        ...state,
        labels: state.labels.includes(action.value)
          ? state.labels.filter((l) => l !== action.value)
          : [...state.labels, action.value],
      };
    case "reset":
      return DEFAULT_FILTERS;
  }
}

const field = "w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm";
const caption = "mb-1 block text-xs uppercase tracking-wide text-zinc-500";

export function FilterPanel({ initial, onApply }: { initial: Filters; onApply: (f: Filters) => void }) {
  const [draft, dispatch] = useReducer(reducer, initial);
  const [open, setOpen] = useState(true);
  const searchRef = useRef<HTMLInputElement>(null);
  const opened = useRef(false); // false until the user presses the button

  // Every change in the panel goes into the URL.
  useEffect(() => {
    onApply(draft);
  }, [draft, onApply]);

  // Opening the panel puts the cursor straight into search.
  useEffect(() => {
    if (open && opened.current) searchRef.current?.focus();
  }, [open]);

  return (
    <aside className="space-y-4">
      <button
        type="button"
        onClick={() => {
          opened.current = true;
          setOpen((o) => !o);
        }}
        aria-expanded={open}
        className="text-sm font-medium text-zinc-300 hover:text-white"
      >
        {open ? "Hide filters ▴" : "Show filters ▾"}
      </button>
      {open && (
        <div className="space-y-4">
          <SearchInput ref={searchRef} value={draft.q} onChange={(e) => dispatch({ type: "q", value: e.target.value })} />
          <label className="block">
            <span className={caption}>Language</span>
            <select value={draft.lang} onChange={(e) => dispatch({ type: "lang", value: e.target.value })} className={field}>
              <option value="">Any language</option>
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {LANGUAGE_NAMES[lang]}
                </option>
              ))}
            </select>
          </label>
          <fieldset className="space-y-1">
            <legend className={caption}>Labels (any of)</legend>
            {LABEL_OPTIONS.map((label) => (
              <label key={label} className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={draft.labels.includes(label)} onChange={() => dispatch({ type: "label", value: label })} />
                {label}
              </label>
            ))}
          </fieldset>
          <label className="block">
            <span className={caption}>Updated</span>
            <select value={draft.updated} onChange={(e) => dispatch({ type: "updated", value: e.target.value as Updated })} className={field}>
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              <option value="365">Last year</option>
              <option value="any">Any time</option>
            </select>
          </label>
          <label className="block">
            <span className={caption}>Sort by</span>
            <select value={draft.sort} onChange={(e) => dispatch({ type: "sort", value: e.target.value as Sort })} className={field}>
              <option value="created">Newest</option>
              <option value="updated">Recently updated</option>
              <option value="comments">Most discussed</option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={draft.unassigned} onChange={(e) => dispatch({ type: "unassigned", value: e.target.checked })} />
            Only issues nobody has taken
          </label>
          <button type="button" onClick={() => dispatch({ type: "reset" })} className="text-sm text-zinc-400 underline hover:text-zinc-200">
            Reset filters
          </button>
        </div>
      )}
    </aside>
  );
}
