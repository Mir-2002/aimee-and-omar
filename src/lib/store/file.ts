import "server-only";
import { randomUUID } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { nameKey } from "@/lib/names";
import type { NewRsvp, Rsvp, RsvpStore } from "./types";

/**
 * Local development store: data/rsvps.json and data/guest-list.csv.
 * Not for production (serverless hosts have a read-only, ephemeral disk); use Supabase there.
 */
const DATA_DIR = path.join(process.cwd(), "data");
const RSVP_FILE = path.join(DATA_DIR, "rsvps.json");
const GUEST_FILE = path.join(DATA_DIR, "guest-list.csv");

let queue: Promise<unknown> = Promise.resolve();
/** Serialises writes so two submissions can't overwrite each other. */
function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn);
  queue = run.catch(() => undefined);
  return run;
}

async function readAll(): Promise<Rsvp[]> {
  try {
    return JSON.parse(await fs.readFile(RSVP_FILE, "utf8")) as Rsvp[];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw err;
  }
}

async function writeAll(rows: Rsvp[]) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${RSVP_FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(rows, null, 2));
  await fs.rename(tmp, RSVP_FILE);
}

export const fileStore: RsvpStore = {
  async list() {
    return (await readAll()).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },
  async count() {
    return (await readAll()).length;
  },
  async findByNameKey(key) {
    return (await readAll()).find((r) => r.nameKey === key) ?? null;
  },
  async findByInviteCode(code) {
    return (await readAll()).find((r) => r.inviteCode === code) ?? null;
  },
  create(input: NewRsvp) {
    return withLock(async () => {
      const rows = await readAll();
      const now = new Date().toISOString();
      const row: Rsvp = { id: randomUUID(), ...input, emailStatus: null, checkedInAt: null, createdAt: now, updatedAt: now };
      rows.push(row);
      await writeAll(rows);
      return row;
    });
  },
  update(id, patch) {
    return withLock(async () => {
      const rows = await readAll();
      const row = rows.find((r) => r.id === id);
      if (!row) return;
      Object.assign(row, patch, { updatedAt: new Date().toISOString() });
      await writeAll(rows);
    });
  },
  remove(id) {
    return withLock(async () => {
      await writeAll((await readAll()).filter((r) => r.id !== id));
    });
  },
  async guestListKeys() {
    let text: string;
    try {
      text = await fs.readFile(GUEST_FILE, "utf8");
    } catch {
      return new Set();
    }
    const keys = new Set<string>();
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    for (const [i, line] of lines.entries()) {
      const [first = "", last = ""] = line.split(",").map((c) => c.replace(/^"|"$/g, "").trim());
      if (i === 0 && first.toLowerCase().replace(/[^a-z]/g, "") === "firstname") continue; // header row
      if (first && last) keys.add(nameKey(first, last));
    }
    return keys;
  },
};
