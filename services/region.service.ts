import { regionRepository, cultureRepository, foodRepository, placeRepository, storyRepository } from "@/repositories";
import type { Region, Culture, Food, Place, Story } from "@/types/domain";

export interface RegionDetail {
  region: Region;
  cultures: Culture[];
  foods: Food[];
  places: Place[];
  stories: Story[];
}

export async function getAllRegions(): Promise<Region[]> {
  return regionRepository.getAll();
}

export async function getRegionBySlug(slug: string): Promise<Region | null> {
  return regionRepository.getBySlug(slug);
}

export async function getRegionsByIsland(island: string): Promise<Region[]> {
  return regionRepository.getByIsland(island);
}

export async function getRegionDetail(slug: string): Promise<RegionDetail | null> {
  const region = await regionRepository.getBySlug(slug);
  if (!region) return null;

  const [cultures, foods, places, allStories] = await Promise.all([
    cultureRepository.getByRegionId(region.id),
    foodRepository.getByRegionId(region.id),
    placeRepository.getByRegionId(region.id),
    storyRepository.getAll(),
  ]);

  const stories = allStories.filter((s) =>
    s.referencedEntityIds.includes(region.id)
  );

  return { region, cultures, foods, places, stories };
}
