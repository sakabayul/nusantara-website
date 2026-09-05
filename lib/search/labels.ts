export type SearchContentType =
  | "region"
  | "culture"
  | "food"
  | "place"
  | "story";

export const SEARCH_TYPE_LABELS: Record<SearchContentType, string> = {
  region: "Wilayah",
  culture: "Budaya",
  food: "Kuliner",
  place: "Destinasi",
  story: "Cerita",
};

export function getTypeLabel(type: SearchContentType) {
  return SEARCH_TYPE_LABELS[type];
}

export interface SearchSuggestion {
  id: string;
  type: SearchContentType;
  title: string;
  href: string;
  regionName?: string;
  matchLabel: string;
}
