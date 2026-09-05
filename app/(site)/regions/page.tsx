import type { Metadata } from "next";

import { RegionCard } from "@/components/content/region-card";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getAllRegions } from "@/services";

export const metadata: Metadata = {
  title: "Regions — Nusantara",
  description:
    "Jelajahi wilayah-wilayah Indonesia dan temukan budaya, kuliner, destinasi, serta cerita dari setiap region.",
};

export default async function RegionsIndexPage() {
  const regions = await getAllRegions();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Regions" },
        ]}
      />

      <header className="mt-6 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
          Region
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">
          Wilayah Indonesia
        </h1>
        <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
          Telusuri region-region yang kami kurasi untuk menemukan budaya khas,
          kuliner lokal, destinasi menarik, dan cerita dari setiap wilayah.
        </p>
      </header>

      <ul
        role="list"
        aria-label="Daftar wilayah Indonesia"
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {regions.map((region) => (
          <RegionCard key={region.id} region={region} />
        ))}
      </ul>
    </div>
  );
}
