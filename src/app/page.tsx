import Image from "next/image";
import { AttireTabs } from "@/components/AttireTabs";
import { Countdown } from "@/components/Countdown";
import { Envelope } from "@/components/Envelope";
import { CalendarIcon, ChevronIcon, ClockIcon, HangerIcon, ItineraryIcon, PinIcon } from "@/components/Icons";
import { MusicToggle } from "@/components/MusicToggle";
import { Nav } from "@/components/Nav";
import { Petals } from "@/components/Petals";
import { Reveal } from "@/components/Reveal";
import { RsvpForm } from "@/components/RsvpForm";
import { attire } from "@/config/attire";
import { coupleNames, site } from "@/config/site";

const FAQ: { q: string; a: string | string[] }[] = [
  {
    q: "Can I bring a plus-one?",
    a: "Due to limited space, we are only able to accommodate those guests formally invited on our wedding invitation. We want to be surrounded by our families, friends, and familiar faces. Thank you for understanding.",
  },
  {
    q: "Is there a dress code?",
    a: "While we truly appreciate your personal style, we kindly request our guests to wear formal or semi-formal attire. For ladies, shades of pink, soft blush or beige (no black or champagne, please); for gentlemen, a barong. Our principal sponsors have their own dress code; see the Attire section for both. We cannot wait to see you dressed up!",
  },
  {
    q: "How can I help the couple have the best time on their wedding day?",
    a: ["Be there on time.", "Wear appropriate attire.", "Stay until the end of the party.", "Enjoy and have fun!"],
  },
  {
    q: "How do I get to the venue?",
    a: `${site.venue.name} is in ${site.venue.area}. There's parking on site, and the map link in the Details section opens directions.`,
  },
  {
    q: "When should I RSVP?",
    a: `Please reply by ${site.rsvpDeadlineLabel} so we can finalise numbers with the venue.`,
  },
  {
    q: "Can I take photos?",
    a: "Yes! After the celebration, a shared gallery will open on this site so everyone can upload their photos.",
  },
];

function SectionTitle({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <Reveal className="flex flex-col items-center gap-2 text-center">
      {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.32em] text-muted">{eyebrow}</p>}
      <h2 className="font-script text-5xl leading-tight sm:text-6xl">{title}</h2>
      <span className="mt-2 h-px w-16 bg-accent" aria-hidden="true" />
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      <Envelope />
      <Nav />
      <MusicToggle />
      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="flex flex-wrap bg-alt" aria-label="Invitation">
          <div className="relative aspect-[2/3] max-h-[980px] min-w-0 grow basis-[360px] overflow-hidden bg-[#7e858a]">
            <div className="hero-zoom absolute inset-0">
              <Image
                src="/images/hero.jpg"
                alt="Aimee in her lace gown holding hands with Omar"
                fill
                priority
                quality={90}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover object-[center_40%]"
              />
            </div>
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/5 bg-gradient-to-b from-black/20 to-transparent" />
            <div className="absolute inset-x-0 top-[2.5%] flex flex-col items-center gap-0.5 text-center text-white sm:top-[7%] sm:gap-1">
              <span className="load-up text-[10px] font-semibold uppercase tracking-[0.4em] sm:text-xs" style={{ "--delay": "300ms" } as React.CSSProperties}>
                Save the date
              </span>
              <span className="load-up font-serif text-xl tracking-[0.14em] sm:text-3xl" style={{ "--delay": "450ms" } as React.CSSProperties}>
                {site.weddingDateShort}
              </span>
            </div>
          </div>

          <div className="relative flex min-w-0 grow basis-[360px] flex-col items-center justify-center gap-5 overflow-hidden bg-bg px-6 py-16 text-center sm:px-10">
            <Petals />
            <Image
              src="/images/monogram-flourish.png"
              alt={`${coupleNames} monogram`}
              width={900}
              height={896}
              sizes="160px"
              priority
              className="load-up relative h-auto w-36 sm:w-40"
              style={{ "--delay": "150ms" } as React.CSSProperties}
            />
            <p className="load-up relative text-[11px] font-semibold uppercase tracking-[0.26em] text-muted sm:text-xs sm:tracking-[0.38em]" style={{ "--delay": "300ms" } as React.CSSProperties}>
              Together with their families
            </p>
            <h1 className="load-up relative font-script text-[clamp(2.25rem,10.5vw,3rem)] leading-tight whitespace-nowrap sm:text-7xl" style={{ "--delay": "450ms" } as React.CSSProperties}>
              {coupleNames}
            </h1>
            <p className="load-up relative max-w-sm font-serif text-2xl italic leading-snug" style={{ "--delay": "600ms" } as React.CSSProperties}>
              invite you to celebrate their wedding
            </p>
            <div className="load-up relative flex items-center gap-3" style={{ "--delay": "750ms" } as React.CSSProperties}>
              <span className="hidden h-px w-10 bg-accent sm:block" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] sm:text-sm sm:tracking-[0.24em]">{site.weddingDateLabel}</span>
              <span className="hidden h-px w-10 bg-accent sm:block" aria-hidden="true" />
            </div>
            <p className="load-up relative font-serif text-xl text-muted" style={{ "--delay": "850ms" } as React.CSSProperties}>
              {site.venue.name}
            </p>
            <div className="load-up relative mt-2" style={{ "--delay": "1000ms" } as React.CSSProperties}>
              <Countdown target={site.weddingDate} />
            </div>
            <a
              href="#rsvp"
              className="load-up lift relative mt-3 inline-flex min-h-12 items-center rounded-full bg-btn px-9 text-xs font-semibold uppercase tracking-[0.24em] text-btn-ink"
              style={{ "--delay": "1150ms" } as React.CSSProperties}
            >
              RSVP now
            </a>
          </div>
        </section>

        {/* ---------- Welcome ---------- */}
        <section id="welcome" className="px-6 pt-24 pb-4">
          <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-muted">Welcome</p>
            <h2 className="font-script text-5xl leading-tight sm:text-6xl">Our families &amp; friends</h2>
            <span className="h-px w-16 bg-accent" aria-hidden="true" />
            <p className="font-serif text-xl leading-relaxed sm:text-2xl">
              You didn&apos;t receive this invitation by chance. On this special day, we truly hope you&apos;ll be with us.
              We can&apos;t wait to celebrate, laugh, and make unforgettable memories together!
            </p>
          </Reveal>
        </section>

        {/* ---------- Our story ---------- */}
        <section id="story" className="px-6 py-24">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-12">
            <Reveal className="min-w-0 grow basis-[300px]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[200px] rounded-b-2xl">
                <Image src="/images/rings.jpg" alt="Aimee and Omar showing their rings" fill quality={90} sizes="(min-width: 768px) 480px, 100vw" className="object-cover object-[center_20%]" />
              </div>
            </Reveal>
            <Reveal delay={150} className="flex min-w-0 grow basis-[320px] flex-col gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-muted">Our story</p>
              <h2 className="font-script text-5xl leading-tight sm:text-6xl">Two hearts, one day</h2>
              <p className="font-serif text-xl leading-relaxed">
                What started as a simple meeting blossomed into a beautiful love story. Filled with laughter, adventures,
                and countless memories, our journey led us to a love worth celebrating. And now, we&rsquo;re excited to
                begin our forever together!
              </p>
            </Reveal>
          </div>
        </section>

        {/* ---------- Details ---------- */}
        <section id="details" className="bg-alt px-6 py-24">
          <div className="mx-auto flex max-w-5xl flex-col gap-12">
            <SectionTitle eyebrow="When & where" title="The details" />
            <div className="grid gap-5 md:grid-cols-3">
              {[
                {
                  icon: <CalendarIcon className="size-9" />,
                  label: "When",
                  title: site.weddingDateLabel.replace(" · ", ", "),
                  body: `Ceremony at 3:00 PM · ${site.arrivalNote}`,
                },
                {
                  icon: <PinIcon className="size-9" />,
                  label: "Where",
                  title: site.venue.name,
                  body: site.venue.area,
                  link: { href: site.venue.mapsUrl, label: "Open in Google Maps" },
                },
                {
                  icon: <HangerIcon className="size-9" />,
                  label: "Dress code",
                  title: "Formal or semi-formal",
                  body: "Principal sponsors have their own dress code.",
                  link: { href: "#attire", label: "See attire" },
                },
              ].map((card, i) => (
                <Reveal key={card.label} delay={i * 120} className="lift flex flex-col items-center gap-3 rounded-3xl bg-card px-6 py-10 text-center">
                  <span className="text-accent">{card.icon}</span>
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">{card.label}</span>
                  <span className="font-serif text-2xl leading-snug">{card.title}</span>
                  <span className="text-muted">{card.body}</span>
                  {card.link && (
                    <a
                      href={card.link.href}
                      {...(card.link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] underline decoration-accent underline-offset-4"
                    >
                      {card.link.label}
                    </a>
                  )}
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Attire ---------- */}
        <section id="attire" className="px-6 py-24">
          <div className="mx-auto flex max-w-6xl flex-col gap-10">
            <SectionTitle eyebrow="What to wear" title="Attire" />
            <Reveal>
              <AttireTabs groups={attire} />
            </Reveal>
          </div>
        </section>

        {/* ---------- Itinerary ---------- */}
        <section id="itinerary" className="bg-alt px-6 py-24">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-12">
            <SectionTitle eyebrow={site.weddingDateLabel} title="Itinerary" />

            {/* --time is the time column's width; the line sits at its end + the gap (0.75rem) + half the 2rem dot column. */}
            <ol className="relative flex w-full max-w-xl flex-col [--time:6rem] sm:[--time:8rem]">
              <span aria-hidden="true" className="absolute top-4 bottom-4 left-[calc(var(--time)+1.75rem)] w-px -translate-x-1/2 bg-accent/50" />
              {site.itinerary.map((item, i) => (
                <Reveal as="li" key={item.time} delay={i * 110} className="relative grid grid-cols-[var(--time)_2rem_1fr] items-center gap-x-3 py-4">
                  <span className="text-right font-serif text-xl tabular-nums sm:text-2xl">{item.time}</span>
                  <span aria-hidden="true" className="relative z-10 mx-auto size-3 rounded-full border-2 border-accent bg-bg" />
                  <span className="flex items-center gap-3">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-card text-accent">
                      <ItineraryIcon name={item.icon} className="size-7" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-sm font-semibold uppercase tracking-[0.2em]">{item.title}</span>
                      {item.note && <span className="text-sm text-muted">{item.note}</span>}
                    </span>
                  </span>
                </Reveal>
              ))}
            </ol>

            <Reveal className="flex w-full flex-col items-center gap-3 rounded-3xl border border-accent/40 bg-card px-6 py-8 text-center sm:px-10">
              <ClockIcon className="size-9 text-accent" />
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">Reminder to our dear guests</p>
              <p className="font-script text-4xl">Please arrive early!</p>
              <p className="max-w-lg leading-relaxed text-muted">
                To help everything run smoothly, please arrive at least 30 minutes before the ceremony starts at 3:00 PM.
                This gives you time to settle in, take in the view, and be ready for our big moment.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ---------- Photos ---------- */}
        <section aria-label="Photos of the couple" className="grid gap-3 p-3 sm:grid-cols-3">
          {[
            { src: "/images/veil.jpg", alt: "Omar holding Aimee under her veil", pos: "object-center" },
            { src: "/images/bouquet.jpg", alt: "Aimee and Omar with her bouquet", pos: "object-[center_15%]" },
            { src: "/images/backlit.jpg", alt: "Aimee and Omar, backlit portrait", pos: "object-[center_30%]" },
          ].map((p, i) => (
            <Reveal key={p.src} delay={i * 120} className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image src={p.src} alt={p.alt} fill quality={90} sizes="(min-width: 640px) 33vw, 100vw" className={`object-cover ${p.pos} transition-transform duration-[1.2s] hover:scale-105`} />
            </Reveal>
          ))}
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="px-6 py-24">
          <div className="mx-auto flex max-w-3xl flex-col gap-10">
            <SectionTitle eyebrow="Questions" title="Good to know" />
            <div className="flex flex-col gap-3">
              {FAQ.map((item, i) => (
                <Reveal key={item.q} delay={i * 80}>
                  <details className="group rounded-2xl border border-line bg-card px-6 open:shadow-[0_16px_32px_-28px_rgb(0_0_0/0.5)]">
                    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl font-semibold">
                      {item.q}
                      <ChevronIcon className="size-5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-180" />
                    </summary>
                    {Array.isArray(item.a) ? (
                      <ul className="faq-body flex flex-col gap-1.5 pb-5 text-muted">
                        {item.a.map((line) => (
                          <li key={line} className="flex items-center gap-3">
                            <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                            {line}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="faq-body pb-5 leading-relaxed text-muted">{item.a}</p>
                    )}
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- RSVP ---------- */}
        <section id="rsvp" className="bg-alt px-5 py-24">
          <div className="mx-auto flex max-w-xl flex-col gap-8 text-center">
            <SectionTitle eyebrow={`Please reply by ${site.rsvpDeadlineLabel}`} title="Kindly reply" />
            <Reveal>
              <RsvpForm />
            </Reveal>
          </div>
        </section>

        {/* ---------- Gift guide ---------- */}
        <section id="gifts" className="px-5 py-24">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-10 text-center">
            <SectionTitle eyebrow="In-kind support" title={site.gifts.title} />
            <Reveal className="flex flex-col gap-4 font-serif text-xl leading-relaxed">
              {site.gifts.paragraphs.map((p, i) => (
                <p key={p} className={i === 0 ? "text-2xl text-ink" : "text-muted"}>
                  {p}
                </p>
              ))}
            </Reveal>
            <div className="grid w-full max-w-lg grid-cols-2 items-start gap-4 sm:gap-8">
              {site.gifts.options.map((g, i) => (
                <Reveal key={g.label} delay={i * 120} className="flex flex-col items-center gap-3">
                  <a href={g.image} target="_blank" rel="noreferrer" className="lift block w-full overflow-hidden rounded-2xl border border-line bg-card">
                    <Image src={g.image} alt={`${g.label} QR code for ${coupleNames}`} width={g.width} height={g.height} sizes="(min-width: 640px) 240px, 45vw" className="h-auto w-full" />
                  </a>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">{g.label}</p>
                  <a
                    href={g.image}
                    download={`aimee-omar-${g.label.toLowerCase()}-qr.jpg`}
                    className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink hover:bg-alt"
                  >
                    Save QR
                  </a>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                On your phone? Save the QR, then upload it in your GCash or banking app&apos;s QR scanner.
              </p>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="flex flex-col items-center gap-3 px-6 py-14 text-center">
        <Image src="/images/monogram-mark.png" alt="" width={900} height={732} sizes="72px" className="h-14 w-auto" />
        <span className="font-script text-4xl">{coupleNames}</span>
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">
          {site.weddingDateShort} · {site.venue.name}
        </span>
      </footer>
    </>
  );
}
