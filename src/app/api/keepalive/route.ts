import { connection } from "next/server";
import { getStore, storeName } from "@/lib/store";

/**
 * Called once a day by Vercel Cron (see vercel.json). Free Supabase projects pause after
 * a week without activity, which would break RSVPs before invitations go out.
 */
export async function GET(request: Request) {
  await connection();
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  if (storeName() !== "supabase") return Response.json({ ok: true, store: "file" });
  try {
    const rsvps = await getStore().count();
    return Response.json({ ok: true, store: "supabase", rsvps });
  } catch (err) {
    console.error("[keepalive]", err);
    return Response.json({ ok: false }, { status: 500 });
  }
}
