import {
  cultureRepository,
  foodRepository,
  placeRepository,
  regionRepository,
  storyRepository,
} from "@/repositories";
import type { Culture, Food, Place, Region, Story } from "@/types/domain";

export type ReferencedEntity =
  | { kind: "culture"; entity: Culture }
  | { kind: "food"; entity: Food }
  | { kind: "place"; entity: Place }
  | { kind: "region"; entity: Region };

export interface StoryDetail {
  story: Story;
  referencedEntities: ReferencedEntity[];
  relatedStories: Story[];
}

export async function getAllStories(): Promise<Story[]> {
  return storyRepository.getAll();
}

export async function getStoryBySlug(slug: string): Promise<Story | null> {
  return storyRepository.getBySlug(slug);
}

export async function getLatestStories(limit = 5): Promise<Story[]> {
  return storyRepository.getLatest(limit);
}

export async function getStoryDetail(slug: string): Promise<StoryDetail | null> {
  const story = await storyRepository.getBySlug(slug);
  if (!story) return null;

  const [cultures, foods, places, regions, allStories] = await Promise.all([
    cultureRepository.getAll(),
    foodRepository.getAll(),
    placeRepository.getAll(),
    regionRepository.getAll(),
    storyRepository.getAll(),
  ]);

  const cultureById = new Map(cultures.map((c) => [c.id, c]));
  const foodById = new Map(foods.map((f) => [f.id, f]));
  const placeById = new Map(places.map((p) => [p.id, p]));
  const regionById = new Map(regions.map((r) => [r.id, r]));

  const referencedEntities: ReferencedEntity[] = [];

  for (const id of story.referencedEntityIds) {
    const culture = cultureById.get(id);
    if (culture) {
      referencedEntities.push({ kind: "culture", entity: culture });
      continue;
    }

    const food = foodById.get(id);
    if (food) {
      referencedEntities.push({ kind: "food", entity: food });
      continue;
    }

    const place = placeById.get(id);
    if (place) {
      referencedEntities.push({ kind: "place", entity: place });
      continue;
    }

    const region = regionById.get(id);
    if (region) {
      referencedEntities.push({ kind: "region", entity: region });
    }
  }

  const relatedStories = allStories
    .filter((candidate) => candidate.id !== story.id)
    .map((candidate) => {
      const sharedCount = candidate.referencedEntityIds.filter((id) =>
        story.referencedEntityIds.includes(id)
      ).length;
      return { candidate, sharedCount };
    })
    .sort((a, b) => {
      if (b.sharedCount !== a.sharedCount) {
        return b.sharedCount - a.sharedCount;
      }
      return (
        new Date(b.candidate.publishedAt).getTime() -
        new Date(a.candidate.publishedAt).getTime()
      );
    })
    .map(({ candidate }) => candidate)
    .slice(0, 3);

  return { story, referencedEntities, relatedStories };
}
