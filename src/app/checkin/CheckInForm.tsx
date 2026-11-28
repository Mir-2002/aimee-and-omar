"use client";

import { useActionState, useState } from "react";
import { checkIn, type CheckInState } from "@/app/actions/checkin";

const initial: CheckInState = { status: "idle" };

export function CheckInForm({ adminPreview }: { adminPreview: boolean }) {
  // Remounting the inner form clears it for the next guest sharing the phone.
  const [round, setRound] = useState(0);
  return <Form key={round} adminPreview={adminPreview} onNext={() => setRound((n) => n + 1)} />;
}

function Form({ adminPreview, onNext }: { adminPreview: boolean; onNext: () => void }) {
  const [state, action, pending] = useActionState(checkIn, initial);

  if (state.status === "success") {
    return (
      <div className="load-up flex w-full flex-col items-center gap-4" role="status">
        <svg viewBox="0 0 64 64" className="size-16 text-accent" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="32" cy="32" r="29" />
          <path className="check-draw" d="M20 33l8 8 16-18" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="font-script text-4xl">Welcome, {state.firstName}!</p>
        <p className="text-base leading-relaxed text-muted">
          {state.already
            ? `${state.firstName} ${state.lastName} is already checked in. Enjoy the celebration!`
            : `You're checked in, ${state.firstName} ${state.lastName}. Enjoy the celebration!`}
        </p>
        <button
          type="button"
          onClick={onNext}
          className="mt-2 min-h-11 rounded-full border border-line px-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted hover:bg-alt"
        >
          Check in another guest
        </button>
      </div>
    );
  }

  return (
    <form action={action} className="flex w-full flex-col gap-4">
      <label htmlFor="code" className="text-sm leading-relaxed text-muted">
        Enter the invite code from your RSVP confirmation email.
      </label>
      <input
        id="code"
        name="code"
        required
        autoComplete="off"
        autoCapitalize="characters"
        autoCorrect="off"
        spellCheck={false}
        maxLength={12}
        defaultValue={state.status === "error" ? state.code : undefined}
        placeholder="••••••"
        aria-describedby={state.status === "error" ? "code-error" : undefined}
        aria-invalid={state.status === "error" ? true : undefined}
        className="min-h-14 w-full rounded-xl border border-line bg-bg px-4 text-center font-mono text-2xl tracking-[0.35em] text-ink uppercase outline-none transition-[border-color,box-shadow] placeholder:text-muted/40 focus:border-accent focus:ring-4 focus:ring-accent/15"
      />
      <div aria-live="polite">
        {state.status === "error" && (
          <p id="code-error" className="load-up rounded-xl bg-alt px-4 py-3 text-sm text-ink">
            {state.message}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="lift inline-flex min-h-13 items-center justify-center rounded-full bg-btn px-8 text-sm font-semibold uppercase tracking-[0.22em] text-btn-ink disabled:cursor-wait disabled:opacity-70"
      >
        {pending ? "Checking…" : "Check in"}
      </button>
      {adminPreview && (
        <p className="text-xs text-muted">You&apos;re signed in as an admin, so check-in works before the wedding day for testing.</p>
      )}
    </form>
  );
}
