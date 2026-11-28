"use client";

import { useMemo, useState } from "react";
import type { Rsvp } from "@/lib/store/types";
import { deleteRsvp, setCheckedIn } from "./actions";

const fmt = new Intl.DateTimeFormat("en-PH", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Manila" });
const timeFmt = new Intl.DateTimeFormat("en-PH", { timeStyle: "short", timeZone: "Asia/Manila" });

const EMAIL_LABEL: Record<string, string> = { sent: "Sent", failed: "Failed", skipped: "Not sent (no email key)" };

export function GuestTable({ rsvps }: { rsvps: Rsvp[] }) {
  const [query, setQuery] = useState("");
  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rsvps;
    return rsvps.filter((r) => `${r.firstName} ${r.lastName} ${r.email} ${r.inviteCode ?? ""}`.toLowerCase().includes(q));
  }, [rsvps, query]);

  return (
    <section aria-label="Guest list" className="flex flex-col rounded-2xl bg-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4">
        <h2 className="font-serif text-2xl font-semibold">Guests who RSVP&apos;d</h2>
        <div className="flex flex-wrap gap-2">
          <label htmlFor="search" className="sr-only">
            Search guests
          </label>
          <input
            id="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, email or code"
            className="min-h-10 w-56 rounded-lg border border-line bg-bg px-3 text-sm outline-none focus:border-accent"
          />
          <a href="/admin/export" className="inline-flex min-h-10 items-center rounded-lg border border-line px-3 text-sm hover:bg-alt">
            Export CSV
          </a>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[920px] border-collapse text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider text-muted">
              <th scope="col" className="px-4 py-3 font-semibold">#</th>
              <th scope="col" className="px-4 py-3 font-semibold">Name</th>
              <th scope="col" className="px-4 py-3 font-semibold">Email</th>
              <th scope="col" className="px-4 py-3 font-semibold">Code</th>
              <th scope="col" className="px-4 py-3 font-semibold">Confirmation</th>
              <th scope="col" className="px-4 py-3 font-semibold">RSVP&apos;d</th>
              <th scope="col" className="px-4 py-3 font-semibold">Checked in</th>
              <th scope="col" className="px-4 py-3 font-semibold"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-line">
                <td className="px-4 py-3 text-muted tabular-nums">{rsvps.length - rsvps.indexOf(r)}</td>
                <td className="px-4 py-3 font-medium">{r.firstName} {r.lastName}</td>
                <td className="px-4 py-3 text-muted">{r.email}</td>
                <td className="px-4 py-3 font-mono tracking-wider">{r.inviteCode ?? "—"}</td>
                <td className="px-4 py-3">
                  <span className={r.emailStatus === "failed" ? "font-semibold text-red-800" : "text-muted"}>
                    {r.emailStatus ? EMAIL_LABEL[r.emailStatus] : "—"}
                  </span>
                </td>
                <td className="px-4 py-3 text-muted">{fmt.format(new Date(r.createdAt))}</td>
                <td className="px-4 py-3">
                  <form action={setCheckedIn} className="flex items-center gap-2">
                    <input type="hidden" name="id" value={r.id} />
                    <input type="hidden" name="checkedIn" value={r.checkedInAt ? "0" : "1"} />
                    {r.checkedInAt ? (
                      <>
                        <span className="font-semibold text-green-800">{timeFmt.format(new Date(r.checkedInAt))}</span>
                        <button type="submit" className="min-h-8 rounded-lg px-2 text-xs text-muted hover:bg-alt hover:text-ink" aria-label={`Undo check-in for ${r.firstName} ${r.lastName}`}>
                          Undo
                        </button>
                      </>
                    ) : (
                      <button type="submit" className="min-h-8 rounded-lg border border-line px-3 text-xs hover:bg-alt" aria-label={`Check in ${r.firstName} ${r.lastName}`}>
                        Check in
                      </button>
                    )}
                  </form>
                </td>
                <td className="px-4 py-3 text-right">
                  <form
                    action={deleteRsvp}
                    onSubmit={(e) => {
                      if (!window.confirm(`Remove ${r.firstName} ${r.lastName} from the list?`)) e.preventDefault();
                    }}
                  >
                    <input type="hidden" name="id" value={r.id} />
                    <button type="submit" className="min-h-9 rounded-lg px-3 text-xs text-muted hover:bg-alt hover:text-ink" aria-label={`Remove ${r.firstName} ${r.lastName}`}>
                      Remove
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && (
          <p className="p-10 text-center text-muted">{rsvps.length ? "No guests match your search." : "No RSVPs yet."}</p>
        )}
      </div>
    </section>
  );
}
