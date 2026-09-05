import { EntityNotFound } from "@/components/content/entity-not-found";
import { getAllFoods } from "@/services";

export default async function FoodNotFound() {
  const foods = await getAllFoods();

  return (
    <EntityNotFound
      entityLabel="Kuliner"
      indexHref="/explore"
      indexLabel="Ke Explore"
      recoveryLinks={foods.map((food) => ({
        href: `/food/${food.slug}`,
        label: food.name,
      }))}
    />
  );
}
