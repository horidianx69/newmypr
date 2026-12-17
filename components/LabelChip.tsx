import type { Label } from "@/lib/types";

export function LabelChip({ label }: { label: Label }) {
  return (
    <span
      className="inline-flex items-center rounded-full border px-2 py-0.5 text-xs"
      style={{ borderColor: `#${label.color}`, color: `#${label.color}` }}
    >
      {label.name}
    </span>
  );
}
