import { EntityNotFound } from "@/components/content/entity-not-found";
import { getAllPlaces } from "@/services";

export default async function PlaceNotFound() {
  const places = await getAllPlaces();

  return (
    <EntityNotFound
      entityLabel="Destinasi"
      indexHref="/explore"
      indexLabel="Ke Explore"
      recoveryLinks={places.map((place) => ({
        href: `/places/${place.slug}`,
        label: place.name,
      }))}
    />
  );
}
