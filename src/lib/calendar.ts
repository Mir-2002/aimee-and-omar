import { coupleNames, site } from "@/config/site";

/** Calendar event for the wedding, shared by the email, the RSVP screen and /wedding.ics. */
const title = `${coupleNames}'s Wedding`;
const location = `${site.venue.name}, ${site.venue.area}`;
const details = `Ceremony at 3:00 PM. ${site.arrivalNote}.`;

/** "2027-02-02T15:00:00+08:00" -> "20270202T070000Z" */
const utcStamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

export const ICS_PATH = "/wedding.ics";

export function googleCalendarUrl(siteUrl?: string) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${utcStamp(site.weddingDate)}/${utcStamp(site.weddingEndDate)}`,
    details: siteUrl ? `${details}\n\n${siteUrl}` : details,
    location,
    ctz: "Asia/Manila",
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

/** Escapes text for an iCalendar property value (RFC 5545). */
const icsText = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\n/g, "\\n");

export function icsFile(siteUrl?: string) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Aimee and Omar//Wedding//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:wedding-20270202@aimeeandomar.com",
    `DTSTAMP:${utcStamp("2026-11-28T00:00:00Z")}`,
    `DTSTART:${utcStamp(site.weddingDate)}`,
    `DTEND:${utcStamp(site.weddingEndDate)}`,
    `SUMMARY:${icsText(title)}`,
    `LOCATION:${icsText(location)}`,
    `DESCRIPTION:${icsText(details)}`,
    ...(siteUrl ? [`URL:${siteUrl}`] : []),
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${icsText(title)}`,
    "TRIGGER:-P1D",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n") + "\r\n";
}
