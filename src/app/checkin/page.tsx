import type { Metadata } from "next";
import Image from "next/image";
import { connection } from "next/server";
import { Suspense } from "react";
import { coupleNames, site } from "@/config/site";
import { isAdmin } from "@/lib/auth";
import { isCheckInOpen } from "@/lib/checkin";
import { CheckInForm } from "./CheckInForm";

export const metadata: Metadata = { title: `Check in · ${coupleNames}`, robots: { index: false } };

/** Guests land here from the QR code at the entrance and type the invite code from their email. */
export default function CheckInPage() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-alt px-5 py-10">
      <div className="flex w-full max-w-sm flex-col items-center gap-5 rounded-3xl bg-card px-6 py-10 text-center sm:px-8">
        <Image src="/images/monogram-flourish.png" alt="" width={900} height={896} sizes="96px" priority className="h-auto w-20" />
        <div className="flex flex-col gap-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-muted">Welcome to the wedding of</p>
          <h1 className="font-script text-5xl leading-tight">{coupleNames}</h1>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">{site.weddingDateShort}</p>
        </div>
        <Suspense fallback={<p className="py-8 text-sm text-muted">Loading…</p>}>
          <CheckInGate />
        </Suspense>
      </div>
    </main>
  );
}

async function CheckInGate() {
  await connection(); // whether check-in is open depends on the time of the request
  const open = isCheckInOpen();
  const admin = !open && (await isAdmin());
  if (!open && !admin) {
    return (
      <p className="rounded-xl bg-alt px-4 py-3 text-sm leading-relaxed text-muted">
        Check-in opens on the wedding day. Keep the invite code from your confirmation email handy, and see you there!
      </p>
    );
  }
  return <CheckInForm adminPreview={admin} />;
}
