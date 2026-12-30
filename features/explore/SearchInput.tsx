import type { ComponentProps } from "react";

// React 19: `ref` arrives as a normal prop and goes straight onto the <input>. Before React 19 this needed forwardRef.
export function SearchInput({ ref, ...props }: ComponentProps<"input">) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs uppercase tracking-wide text-zinc-500">Search</span>
      <input
        ref={ref}
        placeholder="docs, tests, typo…"
        className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm"
        {...props}
      />
    </label>
  );
}
