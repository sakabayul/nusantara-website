import {
  cultureRepository,
  foodRepository,
  placeRepository,
  regionRepository,
  storyRepository,
} from "@/repositories";
import type { Culture, Food, Place, Region, Story } from "@/types/domain";

export interface CultureDetail {
  culture: Culture;
  region: Region | null;
  relatedFoods: Food[];
  relatedPlaces: Place[];
  relatedStories: Story[];
}

export async function getAllCultures(): Promise<Culture[]> {
  return cultureRepository.getAll();
}

export async function getCultureBySlug(slug: string): Promise<Culture | null> {
  return cultureRepository.getBySlug(slug);
}

export async function getCulturesByRegion(regionId: string): Promise<Culture[]> {
  return cultureRepository.getByRegionId(regionId);
}

export async function getCultureDetail(slug: string): Promise<CultureDetail | null> {
  const culture = await cultureRepository.getBySlug(slug);
  if (!culture) return null;

  const [regions, foods, places, stories] = await Promise.all([
    regionRepository.getAll(),
    foodRepository.getAll(),
    placeRepository.getAll(),
    storyRepository.getAll(),
  ]);

  return {
    culture,
    region: regions.find((r) => r.id === culture.regionId) ?? null,
    relatedFoods: foods.filter((f) => culture.relatedFoodIds.includes(f.id)),
    relatedPlaces: places.filter((p) => culture.relatedPlaceIds.includes(p.id)),
    relatedStories: stories.filter((s) => culture.relatedStoryIds.includes(s.id)),
  };
}
