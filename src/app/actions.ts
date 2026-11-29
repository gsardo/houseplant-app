"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { auth, signIn, signOut } from "@/auth";
import {
  addUserPlant,
  removeUserPlant,
  setWateringReminder,
} from "@/lib/my-plants";

async function requireUserId() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  return session.user.id;
}

export async function loginAction(
  _prev: string | undefined,
  formData: FormData
) {
  try {
    await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirectTo: "/my-plants",
    });
  } catch (error) {
    if (error instanceof AuthError) return "Invalid username or password.";
    throw error; // redirect is thrown as an error and must propagate
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" });
}

export async function addToMyPlants(plantId: string) {
  const userId = await requireUserId();
  await addUserPlant(userId, plantId);
  revalidatePath("/", "layout");
}

export async function removeFromMyPlants(plantId: string) {
  const userId = await requireUserId();
  await removeUserPlant(userId, plantId);
  revalidatePath("/", "layout");
}

export async function toggleWateringReminder(
  plantId: string,
  enabled: boolean
) {
  const userId = await requireUserId();
  await setWateringReminder(userId, plantId, enabled);
  // STUB: real reminders (cron + email) are not specced yet.
  console.log(
    `[reminder stub] user=${userId} plant=${plantId} watering reminder ${
      enabled ? "enabled" : "disabled"
    }`
  );
  revalidatePath("/my-plants");
}
