import "server-only";
import type { NewRsvp, Rsvp, RsvpStore } from "./types";

/**
 * Production store backed by Supabase (Postgres) through its REST API.
 * Needs SUPABASE_URL and SUPABASE_SECRET_KEY (server-only, never exposed to the browser).
 * Schema: supabase/schema.sql
 */
type Row = {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  name_key: string;
  email_status: Rsvp["emailStatus"];
  invite_code: string | null;
  checked_in_at: string | null;
  created_at: string;
  updated_at: string;
};

const toRsvp = (r: Row): Rsvp => ({
  id: r.id,
  firstName: r.first_name,
  lastName: r.last_name,
  email: r.email,
  nameKey: r.name_key,
  emailStatus: r.email_status,
  inviteCode: r.invite_code,
  checkedInAt: r.checked_in_at,
  createdAt: r.created_at,
  updatedAt: r.updated_at,
});

function config() {
  const url = process.env.SUPABASE_URL;
  // The Vercel Marketplace integration provides SUPABASE_SECRET_KEY (sb_secret_…).
  // Older projects use the legacy JWT service-role key instead.
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("SUPABASE_URL and SUPABASE_SECRET_KEY must be set");
  return { url: url.replace(/\/$/, ""), key };
}

async function rest(pathAndQuery: string, init: RequestInit = {}) {
  const { url, key } = config();
  // New secret keys go only in the `apikey` header; legacy JWT keys also need `Authorization`.
  const auth: Record<string, string> = key.startsWith("eyJ") ? { Authorization: `Bearer ${key}` } : {};
  const res = await fetch(`${url}/rest/v1/${pathAndQuery}`, {
    ...init,
    cache: "no-store",
    headers: {
      apikey: key,
      ...auth,
      "Content-Type": "application/json",
      ...init.headers,
    },
  });
  if (!res.ok) throw new Error(`Supabase ${init.method ?? "GET"} ${pathAndQuery} failed: ${res.status} ${await res.text()}`);
  return res;
}

export const supabaseStore: RsvpStore = {
  async list() {
    const res = await rest("rsvps?select=*&order=created_at.desc");
    return ((await res.json()) as Row[]).map(toRsvp);
  },
  async count() {
    const res = await rest("rsvps?select=id", { method: "HEAD", headers: { Prefer: "count=exact" } });
    return Number(res.headers.get("content-range")?.split("/")[1] ?? 0);
  },
  async findByNameKey(key) {
    const res = await rest(`rsvps?select=*&name_key=eq.${encodeURIComponent(key)}&limit=1`);
    const rows = (await res.json()) as Row[];
    return rows[0] ? toRsvp(rows[0]) : null;
  },
  async findByInviteCode(code) {
    const res = await rest(`rsvps?select=*&invite_code=eq.${encodeURIComponent(code)}&limit=1`);
    const rows = (await res.json()) as Row[];
    return rows[0] ? toRsvp(rows[0]) : null;
  },
  async create(input: NewRsvp) {
    const res = await rest("rsvps", {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({
        first_name: input.firstName,
        last_name: input.lastName,
        email: input.email,
        name_key: input.nameKey,
        invite_code: input.inviteCode,
      }),
    });
    return toRsvp(((await res.json()) as Row[])[0]);
  },
  async update(id, patch) {
    const body: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (patch.email !== undefined) body.email = patch.email;
    if (patch.firstName !== undefined) body.first_name = patch.firstName;
    if (patch.lastName !== undefined) body.last_name = patch.lastName;
    if (patch.emailStatus !== undefined) body.email_status = patch.emailStatus;
    if (patch.inviteCode !== undefined) body.invite_code = patch.inviteCode;
    if (patch.checkedInAt !== undefined) body.checked_in_at = patch.checkedInAt;
    await rest(`rsvps?id=eq.${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(body) });
  },
  async remove(id) {
    await rest(`rsvps?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" });
  },
  async guestListKeys() {
    const res = await rest("guest_list?select=name_key");
    return new Set(((await res.json()) as { name_key: string }[]).map((r) => r.name_key));
  },
};
