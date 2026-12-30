import "server-only";
import { io } from "next/cache";
import { connectDb, Tracker } from "./db";
import type { Viewer } from "./auth";
import type { TrackedIssue } from "./types";

export async function getTracker(userId: string): Promise<TrackedIssue[]> {
    await io(); // from here on, run only when a visitor asks
    await connectDb();
    const doc = await Tracker.findOne({ userId }).lean<{ items: TrackedIssue[] }>();
    return doc?.items ?? [];
}

// Creates the user's tracker on their first save, then adds the issue if it is not there yet.
export async function addIssue(viewer: Viewer, item: TrackedIssue): Promise<void> {
    await connectDb();
    await Tracker.updateOne({ userId: viewer.id }, { $set: { login: viewer.login } }, { upsert: true });
    await Tracker.updateOne({ userId: viewer.id, "items.id": { $ne: item.id } }, { $push: { items: item } });
}

export async function removeIssue(userId: string, issueId: number): Promise<void> {
    await connectDb();
    await Tracker.updateOne({ userId }, { $pull: { items: { id: issueId } } });
}

export async function updateNote(userId: string, issueId: number, note: string): Promise<void> {
    await connectDb();
    await Tracker.updateOne(
        { userId, "items.id": issueId },
        { $set: { "items.$.note": note } }
    );
}
