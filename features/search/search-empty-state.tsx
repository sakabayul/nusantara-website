import Link from "next/link";

import type { SearchResponse } from "@/services/search.service";

type SearchEmptyStateProps = {
  query: string;
  suggestions: string[];
  broaderQueries: string[];
  popularRegions: SearchResponse["popularRegions"];
  popularCategories: SearchResponse["popularCategories"];
};

export function SearchEmptyState({
  query,
  suggestions,
  broaderQueries,
  popularRegions,
  popularCategories,
}: SearchEmptyStateProps) {
  return (
    <section
      aria-live="polite"
      className="rounded-3xl border border-dashed border-amber-950/15 bg-[linear-gradient(180deg,#fffbf2,white)] px-6 py-10 sm:px-8"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
        Tidak ada hasil
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-950">
        Tidak menemukan hasil untuk “{query}”
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base">
        Coba periksa ejaan, gunakan kata kunci yang lebih luas, atau jelajahi
        kategori dan wilayah populer di bawah ini. Halaman ini tidak akan
        meninggalkan Anda di layar kosong.
      </p>

      {suggestions.length > 0 && (
        <div className="mt-8">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
            Mungkin maksud Anda
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <li key={suggestion}>
                <Link
                  href={`/search?q=${encodeURIComponent(suggestion)}`}
                  className="inline-flex rounded-full border border-amber-950/10 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-amber-50 hover:text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
                >
                  {suggestion}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {broaderQueries.length > 0 && (
        <div className="mt-8">
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
            Coba pencarian lebih luas
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {broaderQueries.map((broader) => (
              <li key={broader}>
                <Link
                  href={`/search?q=${encodeURIComponent(broader)}`}
                  className="inline-flex rounded-full border border-amber-950/10 bg-white px-4 py-2 text-sm font-medium text-amber-900 transition-colors hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
                >
                  {broader}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
            Kategori populer
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {popularCategories.map((category) => (
              <li key={category.href}>
                <Link
                  href={category.href}
                  className="inline-flex rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-900 transition-colors hover:bg-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
                >
                  {category.label}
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
            {popularRegions.map((region) => (
              <li key={region.slug}>
                <Link
                  href={region.href}
                  className="inline-flex rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
                >
                  {region.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
