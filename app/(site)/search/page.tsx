import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { SearchBar } from "@/features/search/search-bar";
import { SearchEmptyState } from "@/features/search/search-empty-state";
import { SearchFilters } from "@/features/search/search-filters";
import { SearchResultsList } from "@/features/search/search-results";
import {
  getSearchFilterOptions,
  searchContent,
} from "@/services";
import type { SearchContentType } from "@/lib/search/labels";

export const metadata: Metadata = {
  title: "Search — Nusantara",
  description: "Cari wilayah, budaya, kuliner, destinasi, dan cerita Indonesia.",
  robots: {
    index: false,
    follow: true,
  },
};

type PageProps = {
  searchParams: Promise<{
    q?: string | string[];
    type?: string | string[];
    region?: string | string[];
  }>;
};

function firstValue(value?: string | string[]) {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

function isContentType(value: string): value is SearchContentType {
  return ["region", "culture", "food", "place", "story"].includes(value);
}

export default async function SearchPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const query = firstValue(params.q).trim();
  const typeParam = firstValue(params.type);
  const regionParam = firstValue(params.region);

  const type = isContentType(typeParam) ? typeParam : "all";
  const region = regionParam || undefined;

  const [filterOptions, response] = await Promise.all([
    getSearchFilterOptions(),
    query
      ? searchContent(query, { type, region })
      : Promise.resolve(null),
  ]);

  const hasQuery = Boolean(query);
  const hasResults = Boolean(response && response.results.length > 0);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Search" },
        ]}
      />

      <header className="mt-6 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
          Discovery
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">
          Pencarian
        </h1>
        <p className="mt-4 text-base leading-relaxed text-stone-600">
          Cari berdasarkan judul, alias, kategori, atau wilayah. Autocomplete
          memprioritaskan kecocokan judul/slug, lalu alias dan kata kunci.
        </p>
      </header>

      <div className="mt-8 max-w-2xl">
        <SearchBar initialQuery={query} autoFocus variant="page" />
      </div>

      <div className="mt-6">
        <Suspense
          fallback={
            <div className="h-24 animate-pulse rounded-2xl bg-amber-50/80" />
          }
        >
          <SearchFilters
            types={filterOptions.types}
            regions={filterOptions.regions}
          />
        </Suspense>
      </div>

      <div className="mt-10">
        {!hasQuery && (
          <section className="rounded-3xl border border-amber-950/8 bg-[linear-gradient(180deg,#fffbf2,white)] px-6 py-10 sm:px-8">
            <h2 className="text-xl font-semibold tracking-tight text-stone-950">
              Mulai pencarian Anda
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
              Ketik kata kunci di atas, atau langsung jelajahi kategori dan
              wilayah populer sebagai titik masuk.
            </p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
                  Kategori populer
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {filterOptions.types.map((item) => (
                    <li key={item.value}>
                      <Link
                        href={
                          item.value === "region"
                            ? "/regions"
                            : item.value === "culture"
                              ? "/culture"
                              : item.value === "food"
                                ? "/food"
                                : item.value === "place"
                                  ? "/places"
                                  : "/stories"
                        }
                        className="inline-flex rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-900 transition-colors hover:bg-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
                  Wilayah populer
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {filterOptions.regions.slice(0, 3).map((regionOption) => (
                    <li key={regionOption.value}>
                      <Link
                        href={`/regions/${regionOption.value}`}
                        className="inline-flex rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
                      >
                        {regionOption.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {hasQuery && response && hasResults && (
          <section>
            <p className="mb-6 text-sm text-stone-600">
              Menampilkan{" "}
              <span className="font-semibold text-stone-950">
                {response.total}
              </span>{" "}
              hasil untuk “{query}”
              {type !== "all" ? ` · filter tipe aktif` : ""}
              {region ? ` · filter wilayah aktif` : ""}
            </p>
            <SearchResultsList results={response.results} />
          </section>
        )}

        {hasQuery && response && !hasResults && (
          <SearchEmptyState
            query={query}
            suggestions={response.suggestions}
            broaderQueries={response.broaderQueries}
            popularRegions={response.popularRegions}
            popularCategories={response.popularCategories}
          />
        )}
      </div>
    </div>
  );
}
