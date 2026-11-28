"use server";

import { getCapacity } from "@/config/site";
import { sendConfirmation } from "@/lib/email";
import { newInviteCode } from "@/lib/inviteCode";
import { cleanName, nameKey } from "@/lib/names";
import { getStore } from "@/lib/store";

export type RsvpState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors?: Partial<Record<"firstName" | "lastName" | "email", string>> }
  | {
      status: "success";
      firstName: string;
      email: string;
      emailStatus: "sent" | "failed" | "skipped";
      updated: boolean;
      /** Only for a first reply: a repeat reply shouldn't reveal the code to whoever typed the name. */
      inviteCode?: string;
    };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function submitRsvp(_prev: RsvpState, formData: FormData): Promise<RsvpState> {
  // Bots fill every field; people never see this one.
  if (String(formData.get("website") ?? "")) return { status: "idle" };

  const firstName = cleanName(String(formData.get("firstName") ?? ""));
  const lastName = cleanName(String(formData.get("lastName") ?? ""));
  const email = String(formData.get("email") ?? "").trim().toLowerCase();

  const fieldErrors: NonNullable<Extract<RsvpState, { status: "error" }>["fieldErrors"]> = {};
  if (!firstName) fieldErrors.firstName = "Please enter your first name.";
  else if (firstName.length > 60) fieldErrors.firstName = "That name looks too long.";
  if (!lastName) fieldErrors.lastName = "Please enter your last name.";
  else if (lastName.length > 60) fieldErrors.lastName = "That name looks too long.";
  if (!EMAIL_RE.test(email) || email.length > 120) fieldErrors.email = "Please enter a valid email address.";
  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors };
  }

  const store = getStore();
  const key = nameKey(firstName, lastName);

  try {
    // Invite-only: when a guest list is loaded, the name must be on it.
    const invited = await store.guestListKeys();
    if (invited.size > 0 && !invited.has(key)) {
      return {
        status: "error",
        message: `We couldn't find ${firstName} ${lastName} on our guest list. Please use the name exactly as it appears on your invitation, or message the couple.`,
      };
    }

    // Replying twice updates the first reply instead of taking a second seat.
    const existing = await store.findByNameKey(key);
    let id: string;
    let inviteCode: string;
    if (existing) {
      inviteCode = existing.inviteCode ?? newInviteCode();
      await store.update(existing.id, { email, firstName, lastName, inviteCode });
      id = existing.id;
    } else {
      if ((await store.count()) >= getCapacity()) {
        return {
          status: "error",
          message: "We've reached our guest capacity. Please reach out to the couple directly.",
        };
      }
      inviteCode = newInviteCode();
      id = (await store.create({ firstName, lastName, email, nameKey: key, inviteCode })).id;
    }

    const emailStatus = await sendConfirmation(email, firstName, inviteCode);
    await store.update(id, { emailStatus });

    return {
      status: "success",
      firstName,
      email,
      emailStatus,
      updated: Boolean(existing),
      ...(existing ? {} : { inviteCode }),
    };
  } catch (err) {
    console.error("[rsvp] submit failed", err);
    return { status: "error", message: "Something went wrong on our side. Please try again in a moment." };
  }
}
