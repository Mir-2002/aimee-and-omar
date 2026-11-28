"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";

const FADE_MS = 1200;
const VOLUME = 0.6;
/** Set when a guest pauses the song, so it doesn't start on its own on their next visit. */
const MUTED_KEY = "music-muted";

function readMuted() {
  try {
    return localStorage.getItem(MUTED_KEY) === "1";
  } catch {
    return false;
  }
}

function writeMuted(muted: boolean) {
  try {
    if (muted) localStorage.setItem(MUTED_KEY, "1");
    else localStorage.removeItem(MUTED_KEY);
  } catch {
    /* storage unavailable (private mode): nothing to remember */
  }
}

/**
 * Floating play/pause control for the background song. Browsers only allow sound after the
 * guest interacts with the page, so it tries to autoplay and, if that's blocked, starts on
 * the first tap, click or key press anywhere. A guest who pauses it isn't auto-played again.
 */
export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const fadeRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const { src, title, artist } = site.music;

  function fadeTo(target: number, done?: () => void) {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
    const from = audio.volume;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / FADE_MS);
      audio.volume = from + (target - from) * k;
      if (k < 1) fadeRef.current = requestAnimationFrame(step);
      else {
        fadeRef.current = null;
        done?.();
      }
    };
    fadeRef.current = requestAnimationFrame(step);
  }

  /** Starts playback with a fade-in; resolves false if the browser blocked it. */
  async function start(): Promise<boolean> {
    const audio = audioRef.current;
    if (!audio) return false;
    audio.volume = 0;
    try {
      await audio.play(); // the <audio> onPlay handler updates the button
      fadeTo(VOLUME);
      return true;
    } catch {
      return false;
    }
  }

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      setPlaying(false);
      writeMuted(true);
      fadeTo(0, () => audio.pause());
      return;
    }
    writeMuted(false);
    await start();
  }

  // Autoplay: try right away, then fall back to the first interaction with the page.
  useEffect(() => {
    if (readMuted()) return;
    // Events that count as a user gesture for media: touch only counts on release, not touchdown.
    const events = ["pointerup", "touchend", "click", "keydown"] as const;
    let done = false;
    const detach = () => events.forEach((e) => window.removeEventListener(e, onInteract, true));
    async function onInteract(event: Event) {
      // A press on the music button itself is handled by toggle().
      if (done || buttonRef.current?.contains(event.target as Node)) return;
      done = true;
      detach();
      if (!(await start())) done = false;
    }
    events.forEach((e) => window.addEventListener(e, onInteract, true));
    start().then((ok) => {
      if (ok) {
        done = true;
        detach();
      }
    });
    return () => {
      done = true;
      detach();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once on mount
  }, []);

  // Pause while the tab is hidden, and pick up again when the guest comes back.
  useEffect(() => {
    let resume = false;
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden && !audio.paused) {
        resume = true;
        audio.pause();
      } else if (!document.hidden && resume) {
        resume = false;
        audio.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
    };
  }, []);

  return (
    <>
      <audio
        ref={audioRef}
        src={src}
        preload="none"
        loop
        onPlay={() => {
          setPlaying(true);
          setStarted(true);
        }}
        onPause={() => setPlaying(false)}
      />
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? `Pause music: ${title} by ${artist}` : `Play music: ${title} by ${artist}`}
        title={`${title} · ${artist}`}
        className="fixed right-4 bottom-4 z-40 flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-full border border-line bg-card/90 px-3 text-accent shadow-[0_12px_30px_-18px_rgb(0_0_0/0.5)] backdrop-blur transition-colors duration-300 hover:bg-card sm:right-6 sm:bottom-6"
      >
        {playing ? <Bars /> : <NoteIcon />}
        {!started && (
          <span className="pr-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink">Play music</span>
        )}
      </button>
    </>
  );
}

function NoteIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 18V5l11-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="17" cy="16" r="3" />
    </svg>
  );
}

/** Animated "now playing" bars; static under reduced motion. */
function Bars() {
  return (
    <span aria-hidden="true" className="flex h-5 w-5 items-end justify-center gap-[3px]">
      {[0, 180, 360].map((delay) => (
        <span key={delay} className="music-bar w-[3px] rounded-full bg-current" style={{ animationDelay: `${delay}ms` }} />
      ))}
    </span>
  );
}
