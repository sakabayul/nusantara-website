'use client'

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useTransition } from "react";

type FilterOption = {
  value: string;
  label: string;
};

type SearchFiltersProps = {
  types: FilterOption[];
  regions: FilterOption[];
};

export function SearchFilters({ types, regions }: SearchFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const currentType = searchParams.get("type") ?? "all";
  const currentRegion = searchParams.get("region") ?? "all";
  const query = searchParams.get("q") ?? "";

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === "all") {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    if (query) params.set("q", query);

    startTransition(() => {
      const qs = params.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname);
    });
  }

  return (
    <div
      className="flex flex-col gap-4 rounded-2xl border border-amber-950/8 bg-white p-4 sm:flex-row sm:items-end sm:justify-between sm:p-5"
      aria-busy={isPending}
    >
      <div className="grid flex-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="search-type-filter"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500"
          >
            Tipe konten
          </label>
          <select
            id="search-type-filter"
            value={currentType}
            onChange={(event) => updateParam("type", event.target.value)}
            className="mt-2 h-10 w-full rounded-xl border border-amber-950/15 bg-amber-50/40 px-3 text-sm text-stone-900 outline-none focus-visible:ring-2 focus-visible:ring-amber-700/30"
          >
            <option value="all">Semua tipe</option>
            {types.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="search-region-filter"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500"
          >
            Wilayah
          </label>
          <select
            id="search-region-filter"
            value={currentRegion}
            onChange={(event) => updateParam("region", event.target.value)}
            className="mt-2 h-10 w-full rounded-xl border border-amber-950/15 bg-amber-50/40 px-3 text-sm text-stone-900 outline-none focus-visible:ring-2 focus-visible:ring-amber-700/30"
          >
            <option value="all">Semua wilayah</option>
            {regions.map((region) => (
              <option key={region.value} value={region.value}>
                {region.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
