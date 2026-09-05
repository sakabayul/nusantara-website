export type Island =
  | "Sumatera"
  | "Jawa"
  | "Kalimantan"
  | "Sulawesi"
  | "Bali"
  | "Nusa Tenggara"
  | "Maluku"
  | "Papua";

export type CultureType =
  | "tradition"
  | "art"
  | "music"
  | "dance"
  | "ceremony"
  | "craft"
  | "language"
  | "other";

export type PlaceType =
  | "natural"
  | "historical"
  | "cultural"
  | "religious"
  | "urban"
  | "other";

export type MediaType = "image" | "video" | "audio";

export type RichText = string;

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Media {
  id: string;
  type: MediaType;
  url: string;
  alt: string;
  caption?: string;
  credit?: string;
  license?: string;
}

export interface Source {
  id: string;
  publisher: string;
  title: string;
  url: string;
  accessedAt: string;
  license?: string;
  notes?: string;
}

interface BaseEntity {
  id: string;
  name: string;
  slug: string;
  summary: string;
  description: string;
  images: Media[];
}

export interface Region extends BaseEntity {
  island: Island;
  coverImage: Media;
  coordinates?: Coordinates;
  cultureIds: string[];
  foodIds: string[];
  placeIds: string[];
  storyIds: string[];
}

export interface Culture extends BaseEntity {
  type: CultureType;
  regionId: string;
  sources: Source[];
  relatedStoryIds: string[];
  relatedFoodIds: string[];
  relatedPlaceIds: string[];
}

export interface Food extends BaseEntity {
  regionIds: string[];
  ingredients?: string[];
  culturalContext?: string;
  sources: Source[];
  relatedCultureIds: string[];
  relatedStoryIds: string[];
}

export interface Place extends BaseEntity {
  type: PlaceType;
  regionId: string;
  coordinates?: Coordinates;
  sources: Source[];
  relatedCultureIds: string[];
  relatedFoodIds: string[];
  relatedStoryIds: string[];
}

export interface Story {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: RichText;
  heroImage: Media;
  publishedAt: string;
  sources: Source[];
  referencedEntityIds: string[];
}
