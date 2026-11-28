"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { coupleNames, site } from "@/config/site";
import { ENVELOPE_KEY } from "@/lib/envelope";

type Phase = "closed" | "opening" | "leaving" | "done";

/** Milliseconds from the tap: flap + card animation, then the overlay fades away. */
const LEAVE_AT = 1900;
const DONE_AT = 2700;
const REDUCED_DONE_AT = 400;

/**
 * Full-screen sealed envelope shown on arrival. Tapping it breaks the seal, opens the flap,
 * slides the card out and fades away to the hero. The tap also counts as the interaction
 * browsers require before the background music may play.
 *
 * Whether it shows is decided before first paint by html[data-envelope] (see layout.tsx),
 * so returning visitors in the same session never see it flash.
 */
export function Envelope() {
  const [phase, setPhase] = useState<Phase>("closed");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  function open() {
    if (phase !== "closed") return;
    const root = document.documentElement;
    try {
      sessionStorage.setItem(ENVELOPE_KEY, "1");
    } catch {
      /* storage unavailable: it will simply show again next visit */
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const leave = () => {
      setPhase("leaving");
      root.dataset.envelope = "revealing"; // let the hero's entrance animations play
    };
    const finish = () => {
      setPhase("done");
      root.dataset.envelope = "open";
    };
    if (reduced) {
      leave();
      timers.current.push(window.setTimeout(finish, REDUCED_DONE_AT));
      return;
    }
    setPhase("opening");
    timers.current.push(window.setTimeout(leave, LEAVE_AT), window.setTimeout(finish, DONE_AT));
  }

  if (phase === "done") return null;

  return (
    <div className="envelope-overlay" data-phase={phase} role="dialog" aria-modal="true" aria-label="Wedding invitation">
      <div className="envelope-stage">
        <p className="envelope-eyebrow">You are invited</p>

        <button type="button" onClick={open} className="envelope" aria-label="Open the invitation">
          <span className="envelope-back" aria-hidden="true" />

          <span className="envelope-card" aria-hidden="true">
            <Image
              src="/images/monogram-flourish.png"
              alt=""
              width={900}
              height={896}
              sizes="80px"
              priority
              className="h-auto w-14 sm:w-16"
            />
            <span className="font-script text-[clamp(1.9rem,8vw,2.6rem)] leading-tight whitespace-nowrap text-ink">
              {coupleNames}
            </span>
            <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-muted sm:text-[0.65rem]">
              {site.weddingDateShort}
            </span>
          </span>

          <span className="envelope-pocket" aria-hidden="true">
            <span className="envelope-pocket-shape" />
          </span>

          <span className="envelope-flap" aria-hidden="true">
            <span className="envelope-flap-shape" />
          </span>

          <span className="envelope-seal" aria-hidden="true">
            <Image src="/images/monogram-mark.png" alt="" width={900} height={732} sizes="48px" priority className="h-auto w-8 sm:w-9" />
          </span>
        </button>

        <p className="envelope-hint" aria-hidden="true">
          Tap to open
        </p>
      </div>
    </div>
  );
}
