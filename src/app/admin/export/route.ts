import { isAdmin } from "@/lib/auth";
import { getStore } from "@/lib/store";

const csvCell = (v: string) => (/[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v);

export async function GET() {
  if (!(await isAdmin())) return new Response("Unauthorized", { status: 401 });
  const rows = await getStore().list();
  const lines = [
    ["First name", "Last name", "Email", "Invite code", "Confirmation email", "RSVP date", "Checked in"].join(","),
    ...rows.map((r) => [r.firstName, r.lastName, r.email, r.inviteCode ?? "", r.emailStatus ?? "", r.createdAt, r.checkedInAt ?? ""].map(csvCell).join(",")),
  ];
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="aimee-omar-rsvps.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
