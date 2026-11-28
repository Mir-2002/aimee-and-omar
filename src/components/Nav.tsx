"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/config/site";
import { useClientOnly, useScrolled } from "@/lib/useClientValue";
import { CloseIcon, MenuIcon } from "./Icons";

const isGalleryOpenNow = () => Date.now() >= Date.parse(site.galleryOpensAt);

const LINKS = [
  { href: "#story", label: "Our story" },
  { href: "#details", label: "Details" },
  { href: "#attire", label: "Attire" },
  { href: "#itinerary", label: "Itinerary" },
  { href: "#faq", label: "FAQ" },
  { href: "#gifts", label: "Gifts" },
];

export function Nav() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const galleryOpen = useClientOnly(isGalleryOpenNow, false);

  const links = galleryOpen ? [...LINKS, { href: "/gallery", label: "Gallery" }] : LINKS;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        scrolled || open ? "bg-bg/90 shadow-[0_8px_24px_-18px_rgb(0_0_0/0.4)] backdrop-blur-md" : "bg-bg/60 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3" aria-label="Main">
        <a href="#top" aria-label="Aimee and Omar, back to top" className="shrink-0">
          <Image src="/images/monogram-mark.png" alt="" width={900} height={732} sizes="48px" className="h-9 w-auto" priority />
        </a>

        <ul className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-[0.2em] md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 hover:after:scale-x-100">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#rsvp"
            className="lift inline-flex min-h-11 items-center rounded-full bg-btn px-5 text-xs font-semibold uppercase tracking-[0.2em] text-btn-ink"
          >
            RSVP
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden transition-[grid-template-rows] duration-500 md:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <ul className="min-h-0 px-5 text-sm font-semibold uppercase tracking-[0.2em]">
          {links.map((l) => (
            <li key={l.href} className="border-t border-line first:border-t-0">
              <a href={l.href} onClick={() => setOpen(false)} className="block py-4">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
