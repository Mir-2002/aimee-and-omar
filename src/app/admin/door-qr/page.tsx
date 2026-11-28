import type { Metadata } from "next";
import Image from "next/image";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import QRCode from "qrcode";
import { Suspense } from "react";
import { coupleNames, site } from "@/config/site";
import { isAdmin } from "@/lib/auth";
import { PrintButton } from "./PrintButton";

export const metadata: Metadata = { title: "Door check-in QR", robots: { index: false } };

/** A printable sign for the entrance: guests scan it and land on /checkin. */
export default function DoorQrPage() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-alt px-5 py-10 print:bg-white print:p-0">
      <Suspense fallback={<p className="text-muted">Loading…</p>}>
        <Sign />
      </Suspense>
    </main>
  );
}

async function checkInUrl() {
  const fromEnv = process.env.SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return `${fromEnv}/checkin`;
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}/checkin`;
}

async function Sign() {
  if (!(await isAdmin())) redirect("/admin/login");
  const url = await checkInUrl();
  const svg = await QRCode.toString(url, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 0,
    color: { dark: "#2e2622", light: "#ffffff" },
  });

  return (
    <>
      <div className="flex w-full max-w-md flex-col items-center gap-6 rounded-3xl bg-card px-8 py-12 text-center shadow-sm print:max-w-none print:shadow-none">
        <Image src="/images/monogram-flourish.png" alt="" width={900} height={896} sizes="112px" priority className="h-auto w-24" />
        <div className="flex flex-col gap-1">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-muted">Welcome to the wedding of</p>
          <h1 className="font-script text-6xl leading-tight">{coupleNames}</h1>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">{site.weddingDateShort}</p>
        </div>
        {/* The SVG comes from our own QR library call, not from user input. */}
        <div className="w-64 [&>svg]:h-auto [&>svg]:w-full" role="img" aria-label={`QR code for ${url}`} dangerouslySetInnerHTML={{ __html: svg }} />
        <div className="flex flex-col gap-2">
          <p className="font-serif text-2xl">Scan to check in</p>
          <p className="max-w-xs text-sm leading-relaxed text-muted">Then enter the invite code from your RSVP confirmation email.</p>
        </div>
      </div>
      <div className="flex flex-col items-center gap-3 print:hidden">
        <p className="text-sm text-muted">
          Opens <span className="font-mono text-ink">{url}</span>
        </p>
        <div className="flex gap-2">
          <PrintButton />
          <a href="/admin" className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-xs font-semibold uppercase tracking-[0.18em] text-muted hover:bg-card">
            Back to dashboard
          </a>
        </div>
      </div>
    </>
  );
}
