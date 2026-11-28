"use client";

import Image from "next/image";
import { useState } from "react";
import type { AttireGroup } from "@/config/attire";

export function AttireTabs({ groups }: { groups: AttireGroup[] }) {
  const [active, setActive] = useState(groups[0].id);
  const group = groups.find((g) => g.id === active) ?? groups[0];

  return (
    <div className="flex flex-col items-center gap-8">
      <div role="tablist" aria-label="Dress code" className="inline-flex rounded-full border border-line bg-card p-1">
        {groups.map((g) => {
          const selected = g.id === active;
          return (
            <button
              key={g.id}
              type="button"
              role="tab"
              id={`tab-${g.id}`}
              aria-selected={selected}
              aria-controls={`panel-${g.id}`}
              onClick={() => setActive(g.id)}
              className={`min-h-11 rounded-full px-5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-300 sm:px-7 ${
                selected ? "bg-btn text-btn-ink" : "text-ink hover:bg-alt"
              }`}
            >
              {g.label}
            </button>
          );
        })}
      </div>

      <div
        key={group.id}
        role="tabpanel"
        id={`panel-${group.id}`}
        aria-labelledby={`tab-${group.id}`}
        className="load-up flex w-full flex-col gap-8"
      >
        <p className="text-center font-serif text-xl italic text-muted">{group.intro}</p>
        <div className="grid gap-6 lg:grid-cols-2">
          {group.looks.map((look, i) => (
            <figure
              key={look.title}
              className="load-up flex flex-col overflow-hidden rounded-3xl bg-card shadow-[0_20px_40px_-32px_rgb(0_0_0/0.45)]"
              style={{ "--delay": `${i * 120}ms` } as React.CSSProperties}
            >
              <div className="relative aspect-[2/1] overflow-hidden">
                <Image
                  src={look.image}
                  alt={look.alt}
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="flex flex-col gap-3 p-6">
                <h3 className="font-serif text-2xl font-semibold">{look.title}</h3>
                <p className="leading-relaxed text-muted">{look.description}</p>
                {look.palettes.map((p) => (
                  <div key={p.label ?? "colours"} className="mt-1 flex flex-col gap-2">
                    {p.label && (
                      <span className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ink">{p.label}</span>
                    )}
                    <ul
                      className="flex flex-wrap gap-3"
                      aria-label={p.label ? `${look.title}: ${p.label} colours` : `${look.title} colours`}
                    >
                      {p.swatches.map((s) => (
                        <li key={s.name} className="flex items-center gap-2 text-xs font-medium text-muted">
                          <span className="size-5 rounded-full ring-1 ring-black/10" style={{ background: s.hex }} />
                          {s.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
