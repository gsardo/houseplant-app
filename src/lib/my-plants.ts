import { UserPlant } from "@/types/user-plant";

// MOCK: in-memory store, resets when the server restarts.
// Swap these functions for Prisma queries later; callers should not need to change.
const globalStore = globalThis as unknown as { __userPlants?: UserPlant[] };
const store: UserPlant[] = (globalStore.__userPlants ??= []);

export async function getUserPlants(userId: string): Promise<UserPlant[]> {
  return store.filter((up) => up.userId === userId);
}

export async function isInMyPlants(userId: string, plantId: string) {
  return store.some((up) => up.userId === userId && up.plantId === plantId);
}

export async function addUserPlant(userId: string, plantId: string) {
  if (await isInMyPlants(userId, plantId)) return;
  store.push({
    userId,
    plantId,
    addedAt: new Date().toISOString(),
    wateringReminder: false,
  });
}

export async function removeUserPlant(userId: string, plantId: string) {
  const i = store.findIndex(
    (up) => up.userId === userId && up.plantId === plantId
  );
  if (i !== -1) store.splice(i, 1);
}

export async function setWateringReminder(
  userId: string,
  plantId: string,
  enabled: boolean
) {
  const up = store.find((u) => u.userId === userId && u.plantId === plantId);
  if (up) up.wateringReminder = enabled;
}
