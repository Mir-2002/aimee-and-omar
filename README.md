# Aimee & Omar · wedding website

Next.js 16 (App Router) + Tailwind CSS 4. Theme: **Cream & Blush**.

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then set ADMIN_PASSWORD at least
npm run dev
```

- Site: http://localhost:3000 (preview the pink palette with `?palette=blush`)
- Guest dashboard: http://localhost:3000/admin

Out of the box, RSVPs are saved to `data/rsvps.json` and confirmation emails are skipped (logged to the terminal). That's enough to try the whole flow.

## Where to change things

| What | File |
| --- | --- |
| Names, date, venue, capacity (150), palette, RSVP deadline, gallery reveal time | `src/config/site.ts` |
| Dress code text and colour swatches | `src/config/attire.ts` |
| Page sections and copy | `src/app/page.tsx` |
| Colours for each palette, animations | `src/app/globals.css` |
| Photos, monograms, attire images | `public/images/` |

Switch the whole site to pink by setting `palette: "blush"` in `src/config/site.ts`.

## RSVP rules

Guests enter first name, last name and email.

- **Capacity:** once 150 guests have replied, new RSVPs are refused (`CAPACITY` env var to change).
- **No duplicates:** the same name replying again updates their email instead of taking another seat. Names are matched ignoring case, accents and extra spaces.
- **Invite-only (optional):** load a guest list (below). When a list exists, only names on it can RSVP. Without a list, anyone with the link can RSVP until capacity.

## Going live (Vercel + Supabase + Resend + Cloudflare domain)

### 1. Put the code on GitHub and import it into Vercel
1. Create a private GitHub repo and push this folder to it.
2. In Vercel: **Add New… > Project**, import the repo, and deploy. (The first deploy works, but RSVPs fail until step 2 is done.)

### 2. Database: Supabase from the Vercel Marketplace
1. In the Vercel project, open **Storage** (or the Marketplace), choose **Supabase**, create a project, and connect it to this Vercel project. Pick the Singapore region if offered (closest to the Philippines).
2. Vercel adds `SUPABASE_URL` and `SUPABASE_SECRET_KEY` (plus a few others the site doesn't use) to the project automatically.
3. Open the Supabase dashboard (**Open in Supabase**), go to **SQL Editor**, paste all of `supabase/schema.sql`, and click **Run**.

**Guest list (optional, makes the RSVP invite-only):** in Supabase **Table Editor > guest_list > Insert > Import data from CSV**, upload a CSV with exactly two columns, `first_name,last_name` (see `data/guest-list.example.csv`). Names are matched ignoring case, accents and spacing; each name can only appear once.

Free Supabase projects pause after a week without activity. `vercel.json` schedules a daily call to `/api/keepalive` to prevent that. Add a `CRON_SECRET` env var (any random 16+ character string) so only Vercel can call it.

### 3. Domain: buy on Cloudflare, point it at Vercel
1. Buy the domain in Cloudflare (**Domain Registration > Register Domains**).
2. In Vercel: **Settings > Domains > Add**, enter the domain (and `www.` if you want it). Vercel shows the exact DNS records to add.
3. In Cloudflare **DNS > Records**, add those records and set each one to **DNS only** (grey cloud, not orange). Vercel issues the HTTPS certificate once they resolve.

### 4. Email: Resend
1. Create a Resend account. Under **Domains > Add Domain**, add your domain (Resend suggests a subdomain like `mail.yourdomain.com`; the main domain works too).
2. Choose **Sign in to Cloudflare** to add the DNS records automatically, or add them by hand as **DNS only**. Wait for **Verified**.
3. Under **API Keys**, create a key with sending access.

### 5. Environment variables in Vercel (Settings > Environment Variables)

| Variable | Value |
| --- | --- |
| `SUPABASE_URL`, `SUPABASE_SECRET_KEY` | Added by the Supabase integration |
| `RESEND_API_KEY` | From Resend |
| `RSVP_FROM_EMAIL` | `Aimee & Omar <rsvp@yourdomain.com>` (must be on the verified domain) |
| `RSVP_REPLY_TO` | Optional: an inbox the couple reads, for guests who reply |
| `SITE_URL` | `https://yourdomain.com` |
| `ADMIN_PASSWORD` | A strong password for `/admin` |
| `ADMIN_SESSION_SECRET` | Optional: a long random string |
| `CRON_SECRET` | A random 16+ character string |

Then **Deployments > Redeploy** so the new values take effect.

### 6. Test
RSVP with your own name and email (add yourself to the guest list first if you loaded one), check the email arrives, then remove yourself in `/admin`.

## Photo gallery

`/gallery` returns "not found" until `galleryOpensAt` (2 Feb 2027, 11 PM Manila) and isn't linked anywhere before then. Set `GALLERY_FORCE_OPEN=true` to preview it. Guest uploads (Cloudflare R2) are the next step; this iteration has the reveal gate and a placeholder page.

## Notes

- Fonts (Parisienne, Cormorant Garamond, Raleway) are self-hosted in `src/app/fonts` under the SIL Open Font License, so builds work offline.
- Animations respect the device's "reduce motion" setting.
