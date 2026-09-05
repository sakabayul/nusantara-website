import { EntityNotFound } from "@/components/content/entity-not-found";
import { getAllCultures } from "@/services";

export default async function CultureNotFound() {
  const cultures = await getAllCultures();

  return (
    <EntityNotFound
      entityLabel="Budaya"
      indexHref="/explore"
      indexLabel="Ke Explore"
      recoveryLinks={cultures.map((culture) => ({
        href: `/culture/${culture.slug}`,
        label: culture.name,
      }))}
    />
  );
}
