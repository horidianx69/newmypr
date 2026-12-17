import { Suspense } from "react";

export default function RepoPage({ params }: PageProps<"/repo/[owner]/[name]">) {
    return (
        <Suspense fallback={<p className="text-zinc-400">Loading…</p>}>
            <RepoTitle params={params} />
        </Suspense>
    );
}

async function RepoTitle({ params }: { params: Promise<{ owner: string; name: string }> }) {
    const { owner, name } = await params;
    return <h1 className="text-2xl font-semibold">{owner}/{name}</h1>;
}