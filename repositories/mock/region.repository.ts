import { regions } from "@/content/seed-data";
import type { RegionRepository } from "../types";

export const mockRegionRepository: RegionRepository = {
  async getAll() {
    return regions;
  },

  async getBySlug(slug) {
    return regions.find((r) => r.slug === slug) ?? null;
  },

  async getByIsland(island) {
    return regions.filter((r) => r.island === island);
  },
};
