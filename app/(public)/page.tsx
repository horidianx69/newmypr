import Link from "next/link";

export default function HomePage() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">Find your first open-source issue</h1>
      <p className="mx-auto mt-3 max-w-xl text-zinc-400">
        Beginner-friendly GitHub issues, and a board to track each one until your pull request is merged.
      </p>
      <Link href="/explore" className="mt-8 inline-block rounded-full bg-emerald-500 px-5 py-2 font-medium text-zinc-950">
        Find an issue
      </Link>
    </div>
  );
}