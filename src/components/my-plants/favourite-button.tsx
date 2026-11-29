import Link from "next/link";
import { auth } from "@/auth";
import { isInMyPlants } from "@/lib/my-plants";
import { addToMyPlants, removeFromMyPlants } from "@/app/actions";

export async function FavouriteButton({ plantId }: { plantId: string }) {
  const session = await auth();
  if (!session?.user?.id) {
    return <Link href="/login">Sign in to add to My Plants</Link>;
  }

  const saved = await isInMyPlants(session.user.id, plantId);
  return saved ? (
    <form action={removeFromMyPlants.bind(null, plantId)}>
      <button type="submit">Remove from My Plants</button>
    </form>
  ) : (
    <form action={addToMyPlants.bind(null, plantId)}>
      <button type="submit">Add to My Plants</button>
    </form>
  );
}
