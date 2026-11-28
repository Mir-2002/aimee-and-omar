import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCapacity, site } from "@/config/site";
import { isAdmin } from "@/lib/auth";
import { getStore, storeName } from "@/lib/store";
import { logout } from "./actions";
import { GuestTable } from "./GuestTable";

export const metadata: Metadata = { title: "Guest dashboard", robots: { index: false } };

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-alt">
      <header className="bg-ink text-bg">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div className="flex items-center gap-3">
            <Image src="/images/monogram-mark.png" alt="" width={900} height={732} className="h-9 w-auto" />
            <span className="font-serif text-xl">Guest dashboard</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {[
              { href: "/admin/door-qr", label: "Door QR" },
              { href: "/admin/email-preview", label: "Email preview" },
            ].map((l) => (
              <a key={l.href} href={l.href} className="inline-flex min-h-10 items-center rounded-full border border-bg/40 px-4 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-bg/10">
                {l.label}
              </a>
            ))}
            <form action={logout}>
              <button type="submit" className="min-h-10 rounded-full border border-bg/40 px-4 text-xs font-semibold uppercase tracking-[0.18em] hover:bg-bg/10">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-8">
        <Suspense fallback={<p className="py-20 text-center text-muted">Loading guests…</p>}>
          <Dashboard />
        </Suspense>
      </main>
    </div>
  );
}

async function Dashboard() {
  if (!(await isAdmin())) redirect("/admin/login");

  const store = getStore();
  const [rsvps, invited] = await Promise.all([store.list(), store.guestListKeys()]);
  const capacity = getCapacity();
  const confirmed = rsvps.length;
  const remaining = Math.max(0, capacity - confirmed);
  const pct = Math.min(100, Math.round((confirmed / capacity) * 100));
  const emailIssues = rsvps.filter((r) => r.emailStatus === "failed").length;
  const checkedIn = rsvps.filter((r) => r.checkedInAt).length;

  const tiles = [
    { label: "Confirmed guests", value: `${confirmed}`, sub: `of ${capacity} seats` },
    { label: "Seats remaining", value: `${remaining}`, sub: "Strictly invite-only, no +1s" },
    {
      label: "Guest list",
      value: invited.size ? `${invited.size}` : "Open",
      sub: invited.size ? "names loaded; only they can RSVP" : "No list loaded, so anyone can RSVP until capacity",
    },
    { label: "Checked in", value: `${checkedIn}`, sub: `of ${confirmed} confirmed guests` },
    { label: "Email problems", value: `${emailIssues}`, sub: "confirmations that failed to send" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <section aria-label="Summary" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {tiles.map((t) => (
          <div key={t.label} className="flex flex-col gap-1 rounded-2xl bg-card p-5">
            <span className="text-sm font-medium text-muted">{t.label}</span>
            <span className="font-serif text-4xl font-semibold">{t.value}</span>
            <span className="text-xs text-muted">{t.sub}</span>
          </div>
        ))}
      </section>

      <section aria-label="Capacity" className="flex flex-col gap-3 rounded-2xl bg-card p-5">
        <div className="flex flex-wrap justify-between gap-2 text-sm">
          <span className="font-semibold">Venue capacity</span>
          <span className="text-muted">{pct}% full</span>
        </div>
        <div
          className="h-3 overflow-hidden rounded-full bg-alt"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={capacity}
          aria-valuenow={confirmed}
          aria-label={`${confirmed} of ${capacity} seats confirmed`}
        >
          <div className="h-full rounded-full bg-btn transition-[width] duration-700" style={{ width: `${pct}%` }} />
        </div>
      </section>

      <GuestTable rsvps={rsvps} />

      <p className="text-xs text-muted">
        Data source: {storeName() === "supabase" ? "Supabase" : "local file (data/rsvps.json), for development only"} · Wedding {site.weddingDateLabel}
      </p>
    </div>
  );
}
