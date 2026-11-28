"use server";

import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { isCheckInOpen } from "@/lib/checkin";
import { normalizeInviteCode } from "@/lib/inviteCode";
import { getStore } from "@/lib/store";

export type CheckInState =
  | { status: "idle" }
  | { status: "error"; message: string; code?: string }
  | { status: "success"; firstName: string; lastName: string; already: boolean };

export async function checkIn(_prev: CheckInState, formData: FormData): Promise<CheckInState> {
  const code = normalizeInviteCode(String(formData.get("code") ?? ""));
  if (!code) return { status: "error", message: "Please enter the invite code from your confirmation email." };

  if (!isCheckInOpen() && !(await isAdmin())) {
    return { status: "error", message: "Check-in opens on the wedding day. See you then!", code };
  }

  try {
    const store = getStore();
    const guest = await store.findByInviteCode(code);
    if (!guest) {
      return {
        status: "error",
        message: "We couldn't find that code. Please check it against your confirmation email, or ask our team at the entrance.",
        code,
      };
    }
    if (guest.checkedInAt) {
      return { status: "success", firstName: guest.firstName, lastName: guest.lastName, already: true };
    }
    await store.update(guest.id, { checkedInAt: new Date().toISOString() });
    revalidatePath("/admin");
    return { status: "success", firstName: guest.firstName, lastName: guest.lastName, already: false };
  } catch (err) {
    console.error("[checkin] failed", err);
    return { status: "error", message: "Something went wrong on our side. Please try again, or ask our team at the entrance.", code };
  }
}
