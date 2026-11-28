import { site } from "@/config/site";

/** The gallery is hidden until GALLERY_OPENS_AT (or the date in site config), unless forced open. */
export function isGalleryOpen(now = Date.now()): boolean {
  if (process.env.GALLERY_FORCE_OPEN === "true") return true;
  const opensAt = Date.parse(process.env.GALLERY_OPENS_AT || site.galleryOpensAt);
  return Number.isFinite(opensAt) && now >= opensAt;
}
