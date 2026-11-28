import { icsFile } from "@/lib/calendar";

/** "Add to calendar" for Apple Calendar, Outlook and anything else that reads .ics files. */
export function GET() {
  return new Response(icsFile(process.env.SITE_URL?.replace(/\/$/, "")), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="aimee-omar-wedding.ics"',
    },
  });
}
