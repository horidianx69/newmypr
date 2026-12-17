import { Suspense } from "react";

export default function LanguagePage({ params }: PageProps<"/language/[lang]">) {
    return (
        <Suspense fallback={<p className="text-zinc-400">Loading…</p>}>
            <LanguageTitle params={params} />
        </Suspense>
    );
}

async function LanguageTitle({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;
    return <h1 className="text-2xl font-semibold">Good first issues in {lang}</h1>;
}