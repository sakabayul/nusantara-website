import { stories } from "@/content/seed-data";
import type { StoryRepository } from "../types";

export const mockStoryRepository: StoryRepository = {
  async getAll() {
    return stories;
  },

  async getBySlug(slug) {
    return stories.find((s) => s.slug === slug) ?? null;
  },

  async getLatest(limit) {
    return [...stories]
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      )
      .slice(0, limit);
  },
};
