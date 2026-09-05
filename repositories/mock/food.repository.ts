import { foods } from "@/content/seed-data";
import type { FoodRepository } from "../types";

export const mockFoodRepository: FoodRepository = {
  async getAll() {
    return foods;
  },

  async getBySlug(slug) {
    return foods.find((f) => f.slug === slug) ?? null;
  },

  async getByRegionId(regionId) {
    return foods.filter((f) => f.regionIds.includes(regionId));
  },
};
