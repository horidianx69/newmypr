"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getViewer, type Viewer } from "@/lib/auth";
import { addIssue as addToDb, removeIssue as removeFromDb } from "@/lib/tracker";

export type Result = { ok: true } | { error: string };

const stage = z.enum(["saved", "working", "pr-opened", "merged"]);
const issueId = z.number().int().positive();

const trackedIssue = z.object({
    id: issueId,
    title: z.string().max(300),
    url: z.url(),
    repo: z.string().max(200),
    stage,
    note: z.string().max(2000),
    savedAt: z.string(),
});
async function signedIn(): Promise<{ user: Viewer } | { error: string }> {
    const user = await getViewer();
    return user ? { user } : { error: "Sign in first." };
}

export async function addIssue(item: unknown): Promise<Result> {
    // 1. Check the data
    const parsed = trackedIssue.safeParse(item);
    if (!parsed.success) return { error: "Invalid issue." };

    // 2. Check the user
    const auth = await signedIn();
    if ("error" in auth) return auth;

    // 3. Save the issue
    await addToDb(auth.user, parsed.data);

    // 4. Refresh the tracker page
    revalidatePath("/tracker");
    return { ok: true };
}

export async function removeIssue(id: unknown): Promise<Result> {
    // 1. Check the data
    const parsed = issueId.safeParse(id);
    if (!parsed.success) return { error: "Invalid issue." };

    // 2. Check the user
    const auth = await signedIn();
    if ("error" in auth) return auth;

    // 3. Remove the issue
    await removeFromDb(auth.user.id, parsed.data);

    // 4. Refresh the tracker page
    revalidatePath("/tracker");
    return { ok: true };
}
