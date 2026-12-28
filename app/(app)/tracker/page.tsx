import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My tracker",
};

export default function TrackerPage() {
  return <h1 className="text-2xl font-semibold">My tracker</h1>;
}
