import type {
  Culture,
  Food,
  Place,
  Region,
  Story,
} from "@/types/domain";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo/site";

export type JsonLdValue =
  | string
  | number
  | boolean
  | null
  | JsonLdValue[]
  | { [key: string]: JsonLdValue };

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path?: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.path
        ? { item: absoluteUrl(item.path) }
        : {}),
    })),
  };
}

export function buildRegionJsonLd(region: Region) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: region.name,
    description: region.summary,
    url: absoluteUrl(`/regions/${region.slug}`),
    image: absoluteUrl(region.coverImage.url),
    ...(region.coordinates
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: region.coordinates.lat,
            longitude: region.coordinates.lng,
          },
        }
      : {}),
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: region.island,
      containedInPlace: {
        "@type": "Country",
        name: "Indonesia",
      },
    },
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function buildCultureJsonLd(
  culture: Culture,
  regionName?: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: culture.name,
    description: culture.summary,
    url: absoluteUrl(`/culture/${culture.slug}`),
    ...(culture.images[0] ? { image: absoluteUrl(culture.images[0].url) } : {}),
    genre: culture.type,
    ...(regionName
      ? {
          contentLocation: {
            "@type": "Place",
            name: regionName,
          },
        }
      : {}),
    inLanguage: "id",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function buildFoodJsonLd(food: Food, regionNames: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: food.name,
    description: food.summary,
    url: absoluteUrl(`/food/${food.slug}`),
    ...(food.images[0] ? { image: [absoluteUrl(food.images[0].url)] } : {}),
    recipeCuisine: "Indonesian",
    ...(food.ingredients?.length
      ? { recipeIngredient: food.ingredients }
      : {}),
    ...(food.culturalContext
      ? { about: food.culturalContext }
      : {}),
    ...(regionNames.length
      ? {
          recipeCategory: regionNames.join(", "),
        }
      : {}),
    inLanguage: "id",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function buildPlaceJsonLd(place: Place, regionName?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: place.name,
    description: place.summary,
    url: absoluteUrl(`/places/${place.slug}`),
    ...(place.images[0] ? { image: absoluteUrl(place.images[0].url) } : {}),
    ...(place.coordinates
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: place.coordinates.lat,
            longitude: place.coordinates.lng,
          },
        }
      : {}),
    ...(regionName
      ? {
          containedInPlace: {
            "@type": "AdministrativeArea",
            name: regionName,
          },
        }
      : {}),
    touristType: place.type,
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function buildStoryJsonLd(story: Story) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: story.title,
    description: story.excerpt,
    url: absoluteUrl(`/stories/${story.slug}`),
    image: [absoluteUrl(story.heroImage.url)],
    datePublished: story.publishedAt,
    inLanguage: "id",
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: absoluteUrl(`/stories/${story.slug}`),
    ...(story.heroImage ? { thumbnailUrl: absoluteUrl(story.heroImage.url) } : {}),
  };
}

export function buildEntityGraph(schemas: JsonLdValue[]) {
  return {
    "@context": "https://schema.org",
    "@graph": schemas,
  };
}
