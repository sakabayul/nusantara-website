import {
  cultureRepository,
  foodRepository,
  placeRepository,
  regionRepository,
  storyRepository,
} from "@/repositories";
import type { Culture, Food, Place, Region, Story } from "@/types/domain";

export interface PlaceDetail {
  place: Place;
  region: Region | null;
  relatedCultures: Culture[];
  relatedFoods: Food[];
  relatedStories: Story[];
}

export async function getAllPlaces(): Promise<Place[]> {
  return placeRepository.getAll();
}

export async function getPlaceBySlug(slug: string): Promise<Place | null> {
  return placeRepository.getBySlug(slug);
}

export async function getPlacesByRegion(regionId: string): Promise<Place[]> {
  return placeRepository.getByRegionId(regionId);
}

export async function getPlaceDetail(slug: string): Promise<PlaceDetail | null> {
  const place = await placeRepository.getBySlug(slug);
  if (!place) return null;

  const [regions, cultures, foods, stories] = await Promise.all([
    regionRepository.getAll(),
    cultureRepository.getAll(),
    foodRepository.getAll(),
    storyRepository.getAll(),
  ]);

  return {
    place,
    region: regions.find((r) => r.id === place.regionId) ?? null,
    relatedCultures: cultures.filter((c) =>
      place.relatedCultureIds.includes(c.id)
    ),
    relatedFoods: foods.filter((f) => place.relatedFoodIds.includes(f.id)),
    relatedStories: stories.filter((s) => place.relatedStoryIds.includes(s.id)),
  };
}
