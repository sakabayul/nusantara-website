import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { RegionExplorer } from "@/features/map";
import { getAllRegions } from "@/services";

export const metadata: Metadata = {
  title: "Explore — Nusantara",
  description:
    "Jelajahi wilayah Indonesia lewat peta interaktif atau daftar kartu yang aksesibel.",
};

export default async function ExplorePage() {
  const regions = await getAllRegions();

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Explore" },
        ]}
      />

      <header className="mt-6 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
          Discovery
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">
          Explore Indonesia
        </h1>
        <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
          Mulai dari wilayah: gunakan peta sebagai pengalaman signature, atau
          mode daftar sebagai jalur setara untuk mobile dan pembaca layar.
        </p>
      </header>

      <div className="mt-12">
        <RegionExplorer regions={regions} />
      </div>
    </div>
  );
}
