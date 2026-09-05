'use client'

import Link from "next/link";

import { EntityImage } from "@/components/content/entity-image";
import { cn } from "@/lib/utils";
import type { Region } from "@/types/domain";

type RegionListViewProps = {
  regions: Region[];
  selectedRegionId: string | null;
  onSelectRegion: (regionId: string) => void;
};

export function RegionListView({
  regions,
  selectedRegionId,
  onSelectRegion,
}: RegionListViewProps) {
  return (
    <ul
      role="list"
      aria-label="Daftar wilayah Indonesia"
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {regions.map((region) => {
        const isSelected = selectedRegionId === region.id;

        return (
          <li key={region.id} className="list-none">
            <article
              className={cn(
                "flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-shadow",
                isSelected
                  ? "border-amber-700 ring-2 ring-amber-700/30"
                  : "border-amber-950/8 hover:shadow-md"
              )}
            >
              <button
                type="button"
                onClick={() => onSelectRegion(region.id)}
                aria-pressed={isSelected}
                aria-label={`Pilih wilayah ${region.name}${region.coordinates ? `, koordinat ${region.coordinates.lat.toFixed(2)}, ${region.coordinates.lng.toFixed(2)}` : ""}`}
                className="group flex flex-1 flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-700/40"
              >
                <EntityImage
                  media={region.coverImage}
                  className="aspect-[4/3] w-full"
                />
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "size-1.5 rounded-full",
                        isSelected ? "bg-amber-800" : "bg-amber-500"
                      )}
                    />
                    {region.island}
                    {isSelected ? " · Dipilih" : ""}
                  </span>
                  <h3 className="text-lg font-semibold tracking-tight text-stone-950 group-hover:text-amber-900">
                    {region.name}
                  </h3>
                  <p className="line-clamp-2 text-sm leading-relaxed text-stone-600">
                    {region.summary}
                  </p>
                </div>
              </button>

              <div className="border-t border-amber-950/8 px-5 py-3">
                <Link
                  href={`/regions/${region.slug}`}
                  className="text-sm font-medium text-amber-800 underline-offset-4 hover:text-amber-950 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
                >
                  Buka halaman wilayah
                </Link>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
