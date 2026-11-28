"use client";

import { useActionState } from "react";
import { login } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  return (
    <form action={action} className="flex w-full flex-col gap-4">
      <label htmlFor="password" className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
        Family password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        className="min-h-12 rounded-xl border border-line bg-bg px-4 outline-none focus:border-accent focus:ring-4 focus:ring-accent/15"
      />
      <p aria-live="polite" className="min-h-5 text-sm text-red-800">
        {state.error}
      </p>
      <button
        type="submit"
        disabled={pending}
        className="lift min-h-12 rounded-full bg-btn text-xs font-semibold uppercase tracking-[0.22em] text-btn-ink disabled:opacity-70"
      >
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}
