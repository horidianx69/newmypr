import { Suspense } from "react";

export default function ProfilePage({ params }: PageProps<"/u/[login]">) {
    return (
        <Suspense fallback={<p className="text-zinc-400">Loading…</p>}>
            <Profile params={params} />
        </Suspense>
    );
}

async function Profile({ params }: { params: Promise<{ login: string }> }) {
    const { login } = await params;
    return <h1 className="text-2xl font-semibold">{login}&apos;s open-source contributions</h1>;
}