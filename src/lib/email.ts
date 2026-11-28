import "server-only";
import { coupleNames, site } from "@/config/site";
import { googleCalendarUrl, ICS_PATH } from "@/lib/calendar";
import type { EmailStatus } from "@/lib/store/types";

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/* Email clients ignore stylesheets, so everything is inline and laid out with tables. */
const INK = "#2e2622";
const MUTED = "#6b5d54";
const LINE = "#e4d8c4";
const SANS = "Arial,Helvetica,sans-serif";

const eyebrow = (text: string, margin = "0 0 12px") =>
  `<p style="margin:${margin};font-family:${SANS};font-size:11px;letter-spacing:3px;text-transform:uppercase;color:${MUTED}">${text}</p>`;

const divider = `<tr><td style="padding:32px 0"><div style="height:1px;background:${LINE};line-height:1px;font-size:1px">&nbsp;</div></td></tr>`;

function button(href: string, label: string) {
  return `<a href="${escape(href)}" style="display:inline-block;margin:4px;padding:11px 20px;border:1px solid ${INK};border-radius:999px;font-family:${SANS};font-size:12px;font-weight:bold;letter-spacing:1.5px;text-transform:uppercase;color:${INK};text-decoration:none">${label}</a>`;
}

function confirmationHtml(firstName: string, inviteCode: string) {
  const siteUrl = process.env.SITE_URL?.replace(/\/$/, "");
  const logo = siteUrl
    ? `<img src="${siteUrl}/images/monogram-flourish.png" alt="${coupleNames}" width="110" style="display:block;margin:0 auto 16px">`
    : "";

  const details = site.emailDetails
    .map((line, i) => `<p style="margin:0 0 6px;font-size:${i === 0 ? 19 : 17}px;color:${i === 0 ? INK : MUTED}">${escape(line)}</p>`)
    .join("");

  const calendarButtons = [
    button(googleCalendarUrl(siteUrl), "Google Calendar"),
    siteUrl ? button(`${siteUrl}${ICS_PATH}`, "Apple / Outlook") : "",
  ].join("");

  const code = escape(inviteCode);

  const gifts = siteUrl
    ? `
        ${divider}
        <tr><td>
          ${eyebrow(site.gifts.title)}
          ${site.gifts.paragraphs.map((p) => `<p style="margin:0 0 12px;font-size:16px;line-height:1.6;color:${MUTED}">${escape(p)}</p>`).join("")}
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px">
            <tr>
              ${site.gifts.options
                .map(
                  (g) => `<td width="50%" valign="top" style="padding:0 6px;text-align:center">
                <a href="${siteUrl}${g.image}" style="text-decoration:none">
                  <img src="${siteUrl}${g.image}" alt="${escape(g.label)} QR code" width="200" style="display:block;width:100%;max-width:200px;height:auto;margin:0 auto;border-radius:10px;border:1px solid ${LINE}">
                </a>
                <p style="margin:8px 0 0;font-family:${SANS};font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${MUTED}">${escape(g.label)}</p>
              </td>`,
                )
                .join("")}
            </tr>
          </table>
          <p style="margin:16px 0 0;font-family:${SANS};font-size:12px;line-height:1.6;color:${MUTED}">On your phone? Tap a code to open it, save the image, then upload it in your GCash or banking app's QR scanner.</p>
        </td></tr>`
    : "";

  return `<!doctype html>
<html><body style="margin:0;background:#fbf7f0;font-family:Georgia,'Times New Roman',serif;color:${INK}">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fbf7f0;padding:32px 16px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:16px;padding:40px 28px;text-align:center">
        <tr><td>
          ${logo}
          ${eyebrow("RSVP confirmed", "0 0 8px")}
          <h1 style="margin:0 0 20px;font-weight:normal;font-size:34px;font-style:italic">${coupleNames}</h1>
          <p style="margin:0 0 12px;font-size:18px;line-height:1.6">Dear ${escape(firstName)},</p>
          <p style="margin:0;font-size:18px;line-height:1.6">Thank you for your RSVP. We can't wait to celebrate with you!</p>
        </td></tr>
        ${divider}
        <tr><td>
          ${details}
          <div style="margin-top:20px">${calendarButtons}</div>
        </td></tr>
        ${divider}
        <tr><td>
          ${eyebrow("Your invite code")}
          <p style="margin:0 auto 12px;display:inline-block;padding:12px 22px;border-radius:12px;background:#f3ebdd;font-family:'Courier New',Courier,monospace;font-size:30px;font-weight:bold;letter-spacing:6px;color:${INK}">${code}</p>
          <p style="margin:0;font-size:15px;line-height:1.6;color:${MUTED}">At the entrance, scan the check-in QR code and enter this code. Please keep this email handy on the day.</p>
        </td></tr>
        ${gifts}
        ${divider}
        <tr><td>
          <p style="margin:0;font-size:14px;line-height:1.6;color:${MUTED}">This invitation is for you only; we're unable to accommodate additional guests.${
            siteUrl ? ` Details and the dress code are on <a href="${siteUrl}" style="color:${INK}">our website</a>.` : ""
          }</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

/** Plain-text twin of the email: some inboxes show it, and spam filters like having one. */
function confirmationText(firstName: string, inviteCode: string) {
  const siteUrl = process.env.SITE_URL?.replace(/\/$/, "");
  return [
    `Dear ${firstName},`,
    "",
    "Thank you for your RSVP. We can't wait to celebrate with you!",
    "",
    ...site.emailDetails,
    "",
    `Add to Google Calendar: ${googleCalendarUrl(siteUrl)}`,
    ...(siteUrl ? [`Add to Apple / Outlook: ${siteUrl}${ICS_PATH}`] : []),
    "",
    `Your invite code: ${inviteCode}`,
    "At the entrance, scan the check-in QR code and enter this code.",
    ...(siteUrl
      ? [
          "",
          site.gifts.title.toUpperCase(),
          ...site.gifts.paragraphs,
          ...site.gifts.options.map((g) => `${g.label}: ${siteUrl}${g.image}`),
        ]
      : []),
    "",
    "This invitation is for you only; we're unable to accommodate additional guests.",
    ...(siteUrl ? [`Details and the dress code: ${siteUrl}`] : []),
    "",
    coupleNames,
  ].join("\n");
}

/**
 * Sends the RSVP confirmation through Resend (https://resend.com) when RESEND_API_KEY is set.
 * Without a key (local development) it just logs, so the form still works.
 */
export async function sendConfirmation(to: string, firstName: string, inviteCode: string): Promise<EmailStatus> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.info(`[rsvp] RESEND_API_KEY not set; would have emailed ${to} (invite code ${inviteCode})`);
    return "skipped";
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RSVP_FROM_EMAIL ?? `${coupleNames} <onboarding@resend.dev>`,
        to: [to],
        subject: `You're on the list! ${coupleNames} · ${site.weddingDateShort.replaceAll(" · ", ".")}`,
        html: confirmationHtml(firstName, inviteCode),
        text: confirmationText(firstName, inviteCode),
        ...(process.env.RSVP_REPLY_TO ? { reply_to: process.env.RSVP_REPLY_TO } : {}),
      }),
    });
    if (!res.ok) {
      console.error(`[rsvp] Resend error ${res.status}: ${await res.text()}`);
      return "failed";
    }
    return "sent";
  } catch (err) {
    console.error("[rsvp] Resend request failed", err);
    return "failed";
  }
}

/** For the local preview at /admin/email-preview. */
export const previewConfirmationHtml = () => confirmationHtml("Maria", "K7MPQ2");
