import Link from "next/link";

import { EntityImage } from "@/components/content/entity-image";
import type { Region } from "@/types/domain";

export function RegionCard({ region }: { region: Region }) {
  return (
    <li className="list-none">
      <Link
        href={`/regions/${region.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-amber-950/8 bg-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
      >
        <EntityImage
          media={region.coverImage}
          className="aspect-[4/3] w-full rounded-t-2xl"
        />
        <div className="flex flex-1 flex-col gap-2 p-5">
          <span className="inline-block w-fit rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
            {region.island}
          </span>
          <h2 className="text-lg font-semibold tracking-tight text-stone-950 group-hover:text-amber-900">
            {region.name}
          </h2>
          <p className="line-clamp-2 text-sm leading-relaxed text-stone-600">
            {region.summary}
          </p>
          <span className="mt-auto pt-2 text-sm font-medium text-amber-800 group-hover:text-amber-950">
            Jelajahi wilayah
          </span>
        </div>
      </Link>
    </li>
  );
}
