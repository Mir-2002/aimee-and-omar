import { isAdmin } from "@/lib/auth";
import { previewConfirmationHtml } from "@/lib/email";

/** Shows the RSVP confirmation email with sample details, so the couple can check it without RSVPing. */
export async function GET() {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });
  return new Response(previewConfirmationHtml(), {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
  });
}
