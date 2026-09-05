import type { Region, Culture, Food, Place, Story } from "@/types/domain";

export interface RegionRepository {
  getAll(): Promise<Region[]>;
  getBySlug(slug: string): Promise<Region | null>;
  getByIsland(island: string): Promise<Region[]>;
}

export interface CultureRepository {
  getAll(): Promise<Culture[]>;
  getBySlug(slug: string): Promise<Culture | null>;
  getByRegionId(regionId: string): Promise<Culture[]>;
}

export interface FoodRepository {
  getAll(): Promise<Food[]>;
  getBySlug(slug: string): Promise<Food | null>;
  getByRegionId(regionId: string): Promise<Food[]>;
}

export interface PlaceRepository {
  getAll(): Promise<Place[]>;
  getBySlug(slug: string): Promise<Place | null>;
  getByRegionId(regionId: string): Promise<Place[]>;
}

export interface StoryRepository {
  getAll(): Promise<Story[]>;
  getBySlug(slug: string): Promise<Story | null>;
  getLatest(limit: number): Promise<Story[]>;
}
