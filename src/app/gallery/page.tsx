import type { Metadata } from "next";
import Image from "next/image";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { coupleNames } from "@/config/site";

export const metadata: Metadata = { title: `Gallery · ${coupleNames}`, robots: { index: false } };

const PHOTOS = [
  { src: "/images/veil.jpg", alt: "Omar holding Aimee under her veil" },
  { src: "/images/smile.jpg", alt: "Aimee smiling beside Omar" },
  { src: "/images/backlit.jpg", alt: "Aimee and Omar, backlit portrait" },
  { src: "/images/rings.jpg", alt: "Aimee and Omar showing their rings" },
  { src: "/images/bouquet.jpg", alt: "Aimee and Omar with her bouquet" },
  { src: "/images/hero.jpg", alt: "Aimee and Omar holding hands" },
];

/** First iteration: the reveal gate works; guest uploads (Cloudflare R2) come next. */
export default function GalleryPage() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-5 py-16">
        <Reveal className="mb-10 flex flex-col items-center gap-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-muted">Thank you for celebrating with us</p>
          <h1 className="font-script text-6xl">Our day, through your eyes</h1>
          <p className="max-w-md text-muted">Guest uploads are coming soon. For now, here are a few of our favourites.</p>
        </Reveal>
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {PHOTOS.map((p, i) => (
            <Reveal key={p.src} delay={(i % 3) * 100} className="mb-4 break-inside-avoid overflow-hidden rounded-2xl">
              <Image src={p.src} alt={p.alt} width={1333} height={2000} quality={90} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
            </Reveal>
          ))}
        </div>
      </main>
    </>
  );
}
