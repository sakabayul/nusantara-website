import type { MetadataRoute } from "next";

import {
  getAllCultures,
  getAllFoods,
  getAllPlaces,
  getAllRegions,
  getAllStories,
} from "@/services";
import { absoluteUrl } from "@/lib/seo/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [regions, cultures, foods, places, stories] = await Promise.all([
    getAllRegions(),
    getAllCultures(),
    getAllFoods(),
    getAllPlaces(),
    getAllStories(),
  ]);

  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/explore"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/regions"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: absoluteUrl("/stories"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];

  const regionRoutes = regions.map((region) => ({
    url: absoluteUrl(`/regions/${region.slug}`),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const cultureRoutes = cultures.map((culture) => ({
    url: absoluteUrl(`/culture/${culture.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const foodRoutes = foods.map((food) => ({
    url: absoluteUrl(`/food/${food.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const placeRoutes = places.map((place) => ({
    url: absoluteUrl(`/places/${place.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const storyRoutes = stories.map((story) => ({
    url: absoluteUrl(`/stories/${story.slug}`),
    lastModified: new Date(story.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    ...staticRoutes,
    ...regionRoutes,
    ...cultureRoutes,
    ...foodRoutes,
    ...placeRoutes,
    ...storyRoutes,
  ];
}
