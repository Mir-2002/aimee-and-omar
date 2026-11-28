import type { Metadata } from "next";
import Image from "next/image";
import { adminConfigured } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Guest dashboard · sign in", robots: { index: false } };

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-alt px-5">
      <div className="flex w-full max-w-sm flex-col items-center gap-6 rounded-3xl bg-card p-8 text-center">
        <Image src="/images/monogram-mark.png" alt="" width={900} height={732} className="h-14 w-auto" />
        <h1 className="font-script text-4xl">Guest dashboard</h1>
        {adminConfigured() ? (
          <LoginForm />
        ) : (
          <p className="text-sm text-muted">
            Set <code className="rounded bg-alt px-1">ADMIN_PASSWORD</code> in <code className="rounded bg-alt px-1">.env.local</code> and restart the server to enable the dashboard.
          </p>
        )}
      </div>
    </main>
  );
}
