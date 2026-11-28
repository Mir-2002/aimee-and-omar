import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { coupleNames, site } from "@/config/site";
import { envelopeScript } from "@/lib/envelope";
import "./globals.css";

/* Fonts are self-hosted (src/app/fonts, SIL Open Font License), so builds need no network. */
const parisienne = localFont({
  src: "./fonts/parisienne-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-parisienne",
});
const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-wght-normal.woff2", style: "normal", weight: "300 700" },
    { path: "./fonts/cormorant-garamond-latin-wght-italic.woff2", style: "italic", weight: "300 700" },
  ],
  variable: "--font-cormorant",
});
const raleway = localFont({
  src: "./fonts/raleway-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-raleway",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: `${coupleNames} · ${site.weddingDateShort.replaceAll(" · ", ".")}`,
  description: `Join ${coupleNames} as they celebrate their wedding on ${site.weddingDateLabel.replace(" · ", ", ")} at ${site.venue.name}.`,
  openGraph: {
    title: `${coupleNames} are getting married`,
    description: `${site.weddingDateLabel.replace(" · ", ", ")} · ${site.venue.name}`,
    images: ["/images/hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf7f0",
};

/** Lets the couple preview the other palette with ?palette=blush, before first paint. */
const paletteScript = `try{var p=new URLSearchParams(location.search).get("palette");if(p==="cream"||p==="blush")document.documentElement.dataset.palette=p}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-palette={site.palette}
      suppressHydrationWarning
      className={`${parisienne.variable} ${cormorant.variable} ${raleway.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: paletteScript }} />
        <script dangerouslySetInnerHTML={{ __html: envelopeScript }} />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
