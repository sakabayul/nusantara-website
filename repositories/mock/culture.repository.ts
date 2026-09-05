import { cultures } from "@/content/seed-data";
import type { CultureRepository } from "../types";

export const mockCultureRepository: CultureRepository = {
  async getAll() {
    return cultures;
  },

  async getBySlug(slug) {
    return cultures.find((c) => c.slug === slug) ?? null;
  },

  async getByRegionId(regionId) {
    return cultures.filter((c) => c.regionId === regionId);
  },
};
