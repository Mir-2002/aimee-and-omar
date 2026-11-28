"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 items-center rounded-full bg-btn px-5 text-xs font-semibold uppercase tracking-[0.18em] text-btn-ink"
    >
      Print sign
    </button>
  );
}
