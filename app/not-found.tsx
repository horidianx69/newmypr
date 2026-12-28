import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-3xl font-semibold">Page not found</h1>
      <Link href="/explore" className="mt-4 inline-block text-emerald-400 hover:underline">
        Explore issues instead
      </Link>
    </div>
  );
}
