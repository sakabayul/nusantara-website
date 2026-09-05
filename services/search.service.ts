import {
  cultureRepository,
  foodRepository,
  placeRepository,
  regionRepository,
  storyRepository,
} from "@/repositories";
import {
  SEARCH_TYPE_LABELS,
  getTypeLabel,
  type SearchContentType,
} from "@/lib/search/labels";

export type { SearchContentType };
export { getTypeLabel };

export interface SearchDocument {
  id: string;
  type: SearchContentType;
  title: string;
  slug: string;
  href: string;
  summary: string;
  regionId?: string;
  regionName?: string;
  aliases: string[];
  keywords: string[];
}

export interface SearchResult extends SearchDocument {
  score: number;
  matchLabel: string;
}

export interface SearchFilters {
  type?: SearchContentType | "all";
  region?: string;
}

export interface SearchResponse {
  query: string;
  results: SearchResult[];
  total: number;
  suggestions: string[];
  broaderQueries: string[];
  popularRegions: Array<{ name: string; slug: string; href: string }>;
  popularCategories: Array<{ label: string; href: string }>;
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function slugToAlias(slug: string) {
  return slug.replace(/-/g, " ");
}

function unique(values: string[]) {
  return [...new Set(values.map((v) => v.trim()).filter(Boolean))];
}

function levenshtein(a: string, b: string) {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const row = Array.from({ length: n + 1 }, (_, i) => i);

  for (let i = 1; i <= m; i++) {
    let prev = i - 1;
    row[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = row[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }

  return row[n];
}

async function buildSearchIndex(): Promise<SearchDocument[]> {
  const [regions, cultures, foods, places, stories] = await Promise.all([
    regionRepository.getAll(),
    cultureRepository.getAll(),
    foodRepository.getAll(),
    placeRepository.getAll(),
    storyRepository.getAll(),
  ]);

  const regionById = new Map(regions.map((r) => [r.id, r]));
  const docs: SearchDocument[] = [];

  for (const region of regions) {
    docs.push({
      id: region.id,
      type: "region",
      title: region.name,
      slug: region.slug,
      href: `/regions/${region.slug}`,
      summary: region.summary,
      regionId: region.id,
      regionName: region.name,
      aliases: unique([slugToAlias(region.slug), region.island]),
      keywords: unique([
        "wilayah",
        "region",
        "provinsi",
        region.island,
        ...region.summary.toLowerCase().split(/\W+/).slice(0, 8),
      ]),
    });
  }

  for (const culture of cultures) {
    const region = regionById.get(culture.regionId);
    docs.push({
      id: culture.id,
      type: "culture",
      title: culture.name,
      slug: culture.slug,
      href: `/culture/${culture.slug}`,
      summary: culture.summary,
      regionId: region?.id,
      regionName: region?.name,
      aliases: unique([slugToAlias(culture.slug), culture.type]),
      keywords: unique([
        "budaya",
        "culture",
        culture.type,
        region?.name ?? "",
        region?.island ?? "",
      ]),
    });
  }

  for (const food of foods) {
    const foodRegions = food.regionIds
      .map((id) => regionById.get(id))
      .filter(Boolean);
    const primaryRegion = foodRegions[0];
    docs.push({
      id: food.id,
      type: "food",
      title: food.name,
      slug: food.slug,
      href: `/food/${food.slug}`,
      summary: food.summary,
      regionId: primaryRegion?.id,
      regionName: primaryRegion?.name,
      aliases: unique([
        slugToAlias(food.slug),
        ...(food.ingredients ?? []).slice(0, 4),
      ]),
      keywords: unique([
        "kuliner",
        "makanan",
        "food",
        ...(food.ingredients ?? []),
        ...foodRegions.map((r) => r!.name),
      ]),
    });
  }

  for (const place of places) {
    const region = regionById.get(place.regionId);
    docs.push({
      id: place.id,
      type: "place",
      title: place.name,
      slug: place.slug,
      href: `/places/${place.slug}`,
      summary: place.summary,
      regionId: region?.id,
      regionName: region?.name,
      aliases: unique([slugToAlias(place.slug), place.type]),
      keywords: unique([
        "destinasi",
        "tempat",
        "place",
        place.type,
        region?.name ?? "",
      ]),
    });
  }

  for (const story of stories) {
    const relatedRegion = story.referencedEntityIds
      .map((id) => regionById.get(id))
      .find(Boolean);
    docs.push({
      id: story.id,
      type: "story",
      title: story.title,
      slug: story.slug,
      href: `/stories/${story.slug}`,
      summary: story.excerpt,
      regionId: relatedRegion?.id,
      regionName: relatedRegion?.name,
      aliases: unique([slugToAlias(story.slug)]),
      keywords: unique([
        "cerita",
        "story",
        "editorial",
        relatedRegion?.name ?? "",
      ]),
    });
  }

  return docs;
}

function scoreDocument(doc: SearchDocument, query: string): SearchResult | null {
  const q = normalize(query);
  if (!q) return null;

  const title = normalize(doc.title);
  const slug = normalize(doc.slug);
  const aliases = doc.aliases.map(normalize);
  const keywords = doc.keywords.map(normalize);
  const region = normalize(doc.regionName ?? "");
  const summary = normalize(doc.summary);

  let score = 0;
  let matchLabel = "Kata kunci";

  if (title === q || slug === q) {
    score = 100;
    matchLabel = "Judul tepat";
  } else if (title.startsWith(q) || slug.startsWith(q.replace(/\s+/g, "-"))) {
    score = 90;
    matchLabel = "Judul";
  } else if (title.includes(q)) {
    score = 80;
    matchLabel = "Judul";
  } else if (aliases.some((alias) => alias === q || alias.startsWith(q))) {
    score = 75;
    matchLabel = "Alias";
  } else if (aliases.some((alias) => alias.includes(q))) {
    score = 65;
    matchLabel = "Alias";
  } else if (region && (region === q || region.includes(q))) {
    score = 60;
    matchLabel = "Wilayah";
  } else if (keywords.some((keyword) => keyword === q || keyword.includes(q))) {
    score = 50;
    matchLabel = "Kategori / kata kunci";
  } else if (summary.includes(q)) {
    score = 35;
    matchLabel = "Deskripsi";
  } else {
    return null;
  }

  const typeLabel = normalize(SEARCH_TYPE_LABELS[doc.type]);
  if (q === typeLabel || typeLabel.includes(q) || q.includes(typeLabel)) {
    score += 5;
  }

  return { ...doc, score, matchLabel };
}

function buildSpellingSuggestions(query: string, docs: SearchDocument[]) {
  const q = normalize(query);
  if (q.length < 3) return [];

  return docs
    .map((doc) => {
      const title = normalize(doc.title);
      const distance = Math.min(
        levenshtein(q, title),
        ...doc.aliases.map((alias) => levenshtein(q, normalize(alias))),
        levenshtein(q, normalize(doc.slug.replace(/-/g, "")))
      );
      return { title: doc.title, distance };
    })
    .filter(({ distance, title }) => {
      const maxDistance = Math.max(2, Math.floor(normalize(title).length / 4));
      return distance > 0 && distance <= maxDistance;
    })
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3)
    .map(({ title }) => title);
}

function buildBroaderQueries(query: string) {
  const parts = query.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return [];

  const broader: string[] = [];
  for (let i = parts.length - 1; i >= 1; i--) {
    broader.push(parts.slice(0, i).join(" "));
  }
  return broader.slice(0, 2);
}

export async function searchContent(
  query: string,
  filters: SearchFilters = {},
  limit = 30
): Promise<SearchResponse> {
  const docs = await buildSearchIndex();
  const regions = await regionRepository.getAll();

  const typeFilter =
    filters.type && filters.type !== "all" ? filters.type : undefined;
  const regionFilter = filters.region
    ? regions.find((r) => r.slug === filters.region)
    : undefined;

  let scored = docs
    .map((doc) => scoreDocument(doc, query))
    .filter((result): result is SearchResult => Boolean(result));

  if (typeFilter) {
    scored = scored.filter((result) => result.type === typeFilter);
  }

  if (regionFilter) {
    scored = scored.filter((result) => result.regionId === regionFilter.id);
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.title.localeCompare(b.title, "id");
  });

  const results = scored.slice(0, limit);

  const popularRegions = regions.slice(0, 3).map((region) => ({
    name: region.name,
    slug: region.slug,
    href: `/regions/${region.slug}`,
  }));

  const popularCategories = [
    { label: "Budaya", href: "/culture" },
    { label: "Kuliner", href: "/food" },
    { label: "Destinasi", href: "/places" },
    { label: "Cerita", href: "/stories" },
    { label: "Wilayah", href: "/regions" },
  ];

  return {
    query,
    results,
    total: scored.length,
    suggestions:
      results.length === 0 ? buildSpellingSuggestions(query, docs) : [],
    broaderQueries: results.length === 0 ? buildBroaderQueries(query) : [],
    popularRegions,
    popularCategories,
  };
}

export async function getSearchSuggestions(
  query: string,
  limit = 8
): Promise<SearchResult[]> {
  if (!query.trim()) return [];
  const response = await searchContent(query, {}, limit);
  return response.results;
}

export async function getSearchFilterOptions() {
  const regions = await regionRepository.getAll();
  return {
    types: (Object.keys(SEARCH_TYPE_LABELS) as SearchContentType[]).map(
      (type) => ({
        value: type,
        label: SEARCH_TYPE_LABELS[type],
      })
    ),
    regions: regions.map((region) => ({
      value: region.slug,
      label: region.name,
    })),
  };
}
