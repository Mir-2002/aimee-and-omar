import "server-only";
import { fileStore } from "./file";
import { supabaseStore } from "./supabase";
import type { RsvpStore } from "./types";

export type { Rsvp, RsvpStore } from "./types";

function supabaseConfigured() {
  return Boolean(process.env.SUPABASE_URL && (process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY));
}

/** Supabase when it's configured, otherwise the local JSON file (development). */
export function getStore(): RsvpStore {
  if (supabaseConfigured()) return supabaseStore;
  if (process.env.VERCEL) {
    // Vercel's disk is read-only, so the file store can't work there.
    throw new Error("Supabase isn't configured: set SUPABASE_URL and SUPABASE_SECRET_KEY in Vercel");
  }
  return fileStore;
}

export function storeName(): "supabase" | "file" {
  return supabaseConfigured() ? "supabase" : "file";
}
