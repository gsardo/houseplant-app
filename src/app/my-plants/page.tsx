import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { getPlantById } from "@/data/plants";
import { getUserPlants } from "@/lib/my-plants";
import { removeFromMyPlants, toggleWateringReminder } from "@/app/actions";

export default async function MyPlantsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const userPlants = await getUserPlants(session.user.id);

  return (
    <div id="my-plants">
      <h1>My Plants</h1>
      {userPlants.length === 0 && (
        <p>
          You haven&apos;t added any plants yet. Browse the <Link href="/">plant
          dictionary</Link> and add the ones you own.
        </p>
      )}
      <ul>
        {userPlants.map((up) => {
          const plant = getPlantById(up.plantId);
          if (!plant) return null;
          return (
            <li key={up.plantId}>
              <Image src={plant.image} alt={plant.commonName} width={100} height={100} />
              <h3>{plant.commonName}</h3>
              <p>Watering: {plant.wateringFrequency}</p>
              <form action={toggleWateringReminder.bind(null, up.plantId, !up.wateringReminder)}>
                <button type="submit">
                  {up.wateringReminder ? "Turn off watering reminder" : "Remind me to water"}
                </button>
              </form>
              <form action={removeFromMyPlants.bind(null, up.plantId)}>
                <button type="submit">Remove</button>
              </form>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
