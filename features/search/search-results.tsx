import Link from "next/link";

import { getTypeLabel } from "@/lib/search/labels";
import type { SearchResult } from "@/services/search.service";

export function SearchResultsList({ results }: { results: SearchResult[] }) {
  return (
    <ul role="list" aria-label="Hasil pencarian" className="space-y-3">
      {results.map((result) => (
        <li key={`${result.type}-${result.id}`}>
          <Link
            href={result.href}
            className="group block rounded-2xl border border-amber-950/8 bg-white px-5 py-4 shadow-sm transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                {getTypeLabel(result.type)}
              </span>
              {result.regionName ? (
                <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-600">
                  {result.regionName}
                </span>
              ) : null}
              <span className="text-xs text-stone-400">{result.matchLabel}</span>
            </div>
            <h2 className="mt-2 text-lg font-semibold tracking-tight text-stone-950 group-hover:text-amber-900">
              {result.title}
            </h2>
            <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-stone-600">
              {result.summary}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
