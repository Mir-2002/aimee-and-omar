"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { endSession, isAdmin, passwordMatches, startSession } from "@/lib/auth";
import { getStore } from "@/lib/store";

export async function login(_prev: { error?: string }, formData: FormData): Promise<{ error?: string }> {
  const password = String(formData.get("password") ?? "");
  if (!passwordMatches(password)) return { error: "That password isn't right." };
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

export async function deleteRsvp(formData: FormData) {
  if (!(await isAdmin())) throw new Error("Unauthorized");
  const id = String(formData.get("id") ?? "");
  if (id) await getStore().remove(id);
  revalidatePath("/admin");
}

/** Manual check-in at the door, for guests without their code (or to undo a mistake). */
export async function setCheckedIn(formData: FormData) {
  if (!(await isAdmin())) throw new Error("Unauthorized");
  const id = String(formData.get("id") ?? "");
  const checkedIn = formData.get("checkedIn") === "1";
  if (id) await getStore().update(id, { checkedInAt: checkedIn ? new Date().toISOString() : null });
  revalidatePath("/admin");
}
