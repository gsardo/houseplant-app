export interface UserPlant {
  userId: string;
  plantId: string;
  nickname?: string;
  addedAt: string; // ISO date
  wateringReminder: boolean;
}
