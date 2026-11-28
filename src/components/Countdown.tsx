"use client";

import { useNowSeconds } from "@/lib/useClientValue";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

/** Live countdown. Renders dashes until mounted so server and client markup match. */
export function Countdown({ target }: { target: string }) {
  const nowSec = useNowSeconds();
  const now = nowSec === null ? null : nowSec * 1000;

  const p = now === null ? null : parts(Date.parse(target) - now);
  const items: [string, number | undefined][] = [
    ["Days", p?.days],
    ["Hours", p?.hours],
    ["Mins", p?.minutes],
    ["Secs", p?.seconds],
  ];

  return (
    <div className="flex gap-2 sm:gap-3" role="timer" aria-label="Countdown to the wedding">
      {items.map(([label, value]) => (
        <div
          key={label}
          className="flex min-w-[64px] flex-col items-center rounded-2xl border border-line bg-card/70 px-2 py-2.5 sm:min-w-[72px]"
        >
          <span className="font-serif text-3xl leading-none tabular-nums">
            {value === undefined ? "–" : String(value).padStart(label === "Days" ? 1 : 2, "0")}
          </span>
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">{label}</span>
        </div>
      ))}
    </div>
  );
}
