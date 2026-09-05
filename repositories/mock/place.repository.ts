import { places } from "@/content/seed-data";
import type { PlaceRepository } from "../types";

export const mockPlaceRepository: PlaceRepository = {
  async getAll() {
    return places;
  },

  async getBySlug(slug) {
    return places.find((p) => p.slug === slug) ?? null;
  },

  async getByRegionId(regionId) {
    return places.filter((p) => p.regionId === regionId);
  },
};
