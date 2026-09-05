import {
  cultureRepository,
  foodRepository,
  regionRepository,
  storyRepository,
} from "@/repositories";
import type { Culture, Food, Region, Story } from "@/types/domain";

export interface FoodDetail {
  food: Food;
  regions: Region[];
  relatedCultures: Culture[];
  relatedStories: Story[];
}

export async function getAllFoods(): Promise<Food[]> {
  return foodRepository.getAll();
}

export async function getFoodBySlug(slug: string): Promise<Food | null> {
  return foodRepository.getBySlug(slug);
}

export async function getFoodsByRegion(regionId: string): Promise<Food[]> {
  return foodRepository.getByRegionId(regionId);
}

export async function getFoodDetail(slug: string): Promise<FoodDetail | null> {
  const food = await foodRepository.getBySlug(slug);
  if (!food) return null;

  const [regions, cultures, stories] = await Promise.all([
    regionRepository.getAll(),
    cultureRepository.getAll(),
    storyRepository.getAll(),
  ]);

  return {
    food,
    regions: regions.filter((r) => food.regionIds.includes(r.id)),
    relatedCultures: cultures.filter((c) =>
      food.relatedCultureIds.includes(c.id)
    ),
    relatedStories: stories.filter((s) => food.relatedStoryIds.includes(s.id)),
  };
}
