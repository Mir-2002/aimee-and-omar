import { site } from "@/config/site";

/** Guests can check themselves in from CHECKIN_OPENS_AT (or the date in site config). */
export function isCheckInOpen(now = Date.now()): boolean {
  const opensAt = Date.parse(process.env.CHECKIN_OPENS_AT || site.checkInOpensAt);
  return Number.isFinite(opensAt) && now >= opensAt;
}
