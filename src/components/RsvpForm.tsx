"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitRsvp, type RsvpState } from "@/app/actions/rsvp";
import { googleCalendarUrl, ICS_PATH } from "@/lib/calendar";

const initial: RsvpState = { status: "idle" };

const inputClass =
  "min-h-12 w-full rounded-xl border bg-bg px-4 text-base text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/15";

function Field({
  id,
  label,
  error,
  ...props
}: { id: string; label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
        {label}
      </label>
      <input
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${inputClass} ${error ? "border-red-700/60" : "border-line"}`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="text-sm text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}

export function RsvpForm() {
  const [state, action, pending] = useActionState(submitRsvp, initial);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="load-up flex flex-col items-center gap-4 rounded-3xl bg-card px-6 py-10 text-center outline-none"
        role="status"
      >
        <svg viewBox="0 0 64 64" className="size-16 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="32" cy="32" r="29" />
          <path className="check-draw" d="M20 33l8 8 16-18" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h3 className="font-script text-5xl">{state.updated ? "Updated!" : "See you there!"}</h3>
        <p className="max-w-sm text-lg leading-relaxed">
          {state.updated
            ? `Thanks, ${state.firstName}. We already had your RSVP, so we've just updated your email.`
            : `Thank you, ${state.firstName}. Your RSVP is confirmed.`}
        </p>
        {state.inviteCode && (
          <div className="flex flex-col items-center gap-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted">Your invite code</p>
            <p className="rounded-xl bg-alt px-5 py-2 font-mono text-3xl font-semibold tracking-[0.3em] text-ink">{state.inviteCode}</p>
            <p className="max-w-xs text-sm text-muted">You&apos;ll enter it at the entrance to check in.{state.emailStatus === "sent" && " It's in your email too."}</p>
          </div>
        )}
        <div className="flex flex-wrap justify-center gap-2">
          {[
            { href: googleCalendarUrl(), label: "Google Calendar" },
            { href: ICS_PATH, label: "Apple / Outlook" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink hover:bg-alt"
            >
              {l.label}
            </a>
          ))}
        </div>
        <p className="rounded-xl bg-alt px-4 py-3 text-sm text-muted">
          {state.emailStatus === "sent"
            ? `A confirmation is on its way to ${state.email}. If it isn't in your inbox in a few minutes, please check your spam folder.`
            : state.emailStatus === "failed"
              ? `We couldn't send the confirmation email to ${state.email}, but your RSVP is saved.`
              : "Your RSVP is saved."}
        </p>
      </div>
    );
  }

  const fe = state.status === "error" ? state.fieldErrors : undefined;

  return (
    <form action={action} noValidate className="flex flex-col gap-5 rounded-3xl bg-card p-6 text-left sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="firstName" label="First name" autoComplete="given-name" required maxLength={60} error={fe?.firstName} />
        <Field id="lastName" label="Last name" autoComplete="family-name" required maxLength={60} error={fe?.lastName} />
      </div>
      <Field
        id="email"
        label="Email"
        type="email"
        inputMode="email"
        autoComplete="email"
        required
        maxLength={120}
        placeholder="you@example.com"
        error={fe?.email}
      />

      {/* Honeypot for bots: hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="text-sm text-muted">Please use your name as it appears on your invitation. This RSVP is for you only.</p>

      <div aria-live="polite">
        {state.status === "error" && !fe && (
          <p className="load-up rounded-xl bg-alt px-4 py-3 text-sm text-ink">{state.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="lift inline-flex min-h-13 items-center justify-center rounded-full bg-btn px-8 text-sm font-semibold uppercase tracking-[0.22em] text-btn-ink disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? <span style={{ animation: "soft-pulse 1.2s ease-in-out infinite" }}>Sending…</span> : "Send RSVP"}
      </button>
    </form>
  );
}
