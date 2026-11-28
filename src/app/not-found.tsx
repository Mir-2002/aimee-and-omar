import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-5 bg-bg px-6 text-center">
      <Image src="/images/monogram-mark.png" alt="" width={900} height={732} className="h-16 w-auto" />
      <h1 className="font-script text-5xl">Page not found</h1>
      <p className="max-w-sm text-muted">This page doesn&apos;t exist (or isn&apos;t open yet).</p>
      <Link href="/" className="lift inline-flex min-h-12 items-center rounded-full bg-btn px-8 text-xs font-semibold uppercase tracking-[0.22em] text-btn-ink">
        Back to the invitation
      </Link>
    </main>
  );
}
