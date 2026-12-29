import { getViewer } from "@/lib/auth";
import { getTracker } from "@/lib/tracker";

// GET /api/tracker: the signed-in user's saved issues, as JSON.
export async function GET() {
  // 1. Check the user
  const user = await getViewer();
  if (!user) return Response.json({ error: "Sign in first." }, { status: 401 });

  // 2. Send their saved issues
  const items = await getTracker(user.id);
  return Response.json({ items, login: user.login });
}
