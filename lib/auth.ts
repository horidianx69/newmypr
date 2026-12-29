import "server-only";
import { auth, currentUser } from "@clerk/nextjs/server";

export interface Viewer {
    id: string; // Clerk user id
    login: string; // GitHub username
}

export async function getViewer(): Promise<Viewer | null> {
    const { userId } = await auth();
    if (!userId) return null;
    const user = await currentUser();
    const github = user?.externalAccounts.find((a) => a.provider === "oauth_github");
    return { id: userId, login: github?.username ?? userId };
}