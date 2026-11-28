import "server-only";
import { coupleNames, site } from "@/config/site";
import type { EmailStatus } from "@/lib/store/types";

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function confirmationHtml(firstName: string) {
  const siteUrl = process.env.SITE_URL?.replace(/\/$/, "");
  const logo = siteUrl
    ? `<img src="${siteUrl}/images/monogram-flourish.png" alt="${coupleNames}" width="120" style="display:block;margin:0 auto 16px">`
    : "";
  return `<!doctype html>
<html><body style="margin:0;background:#fbf7f0;font-family:Georgia,'Times New Roman',serif;color:#2e2622">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fbf7f0;padding:32px 16px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:16px;padding:40px 32px;text-align:center">
        <tr><td>
          ${logo}
          <p style="margin:0 0 8px;font-family:Arial,sans-serif;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#6b5d54">RSVP confirmed</p>
          <h1 style="margin:0 0 20px;font-weight:normal;font-size:34px;font-style:italic">${coupleNames}</h1>
          <p style="margin:0 0 16px;font-size:18px;line-height:1.6">Dear ${escape(firstName)},</p>
          <p style="margin:0 0 16px;font-size:18px;line-height:1.6">Thank you for your RSVP. We can't wait to celebrate with you!</p>
          <p style="margin:24px 0 4px;font-family:Arial,sans-serif;font-size:13px;letter-spacing:2px;text-transform:uppercase">${site.weddingDateLabel}</p>
          <p style="margin:0 0 4px;font-size:17px;color:#6b5d54">${site.venue.name}, ${site.venue.area}</p>
          <p style="margin:0 0 24px;font-size:17px;color:#6b5d54">Ceremony at 3:00 PM · ${site.arrivalNote}</p>
          <p style="margin:0;font-size:15px;line-height:1.6;color:#6b5d54">This invitation is for you only; we're unable to accommodate additional guests.${
            siteUrl ? ` Details and the dress code are on <a href="${siteUrl}" style="color:#2e2622">our website</a>.` : ""
          }</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

/**
 * Sends the RSVP confirmation through Resend (https://resend.com) when RESEND_API_KEY is set.
 * Without a key (local development) it just logs, so the form still works.
 */
export async function sendConfirmation(to: string, firstName: string): Promise<EmailStatus> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.info(`[rsvp] RESEND_API_KEY not set; would have emailed ${to}`);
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
        html: confirmationHtml(firstName),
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
