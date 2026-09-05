import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  CultureCard,
  FoodCard,
  PlaceCard,
  StoryCard,
} from "@/components/content/entity-cards";
import { EntityImage } from "@/components/content/entity-image";
import { RegionCard } from "@/components/content/region-card";
import { SectionHeader } from "@/components/content/section-header";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buildEntityMetadata } from "@/lib/seo/entity-metadata";
import {
  buildBreadcrumbJsonLd,
  buildEntityGraph,
  buildRegionJsonLd,
} from "@/lib/seo/json-ld";
import { getAllRegions, getRegionDetail } from "@/services";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const regions = await getAllRegions();
  return regions.map((region) => ({ slug: region.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getRegionDetail(slug);

  if (!data) {
    return { title: "Region tidak ditemukan — Nusantara" };
  }

  return buildEntityMetadata({
    title: data.region.name,
    description: data.region.summary,
    path: `/regions/${data.region.slug}`,
    image: data.region.coverImage,
    type: "website",
  });
}

function EmptySection({ message }: { message: string }) {
  return (
    <p className="rounded-2xl border border-dashed border-amber-950/15 bg-amber-50/50 px-5 py-8 text-sm leading-relaxed text-stone-600">
      {message}
    </p>
  );
}

export default async function RegionDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const data = await getRegionDetail(slug);

  if (!data) {
    notFound();
  }

  const { region, cultures, foods, places, stories } = data;
  const allRegions = await getAllRegions();
  const relatedRegions = allRegions.filter((r) => r.id !== region.id);

  return (
    <article>
      <JsonLd
        data={buildEntityGraph([
          buildRegionJsonLd(region),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Regions", path: "/regions" },
            { name: region.name, path: `/regions/${region.slug}` },
          ]),
        ])}
      />

      {/* Hero */}
      <section className="relative isolate min-h-[420px] overflow-hidden bg-stone-950 sm:min-h-[480px]">
        <div className="absolute inset-0">
          <EntityImage
            media={region.coverImage}
            priority
            className="h-full w-full"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(28,25,23,0.92)_0%,rgba(28,25,23,0.4)_55%,rgba(28,25,23,0.2)_100%)]"
        />

        <div className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs
            variant="light"
            items={[
              { label: "Home", href: "/" },
              { label: "Regions", href: "/regions" },
              { label: region.name },
            ]}
          />

          <div className="mt-8 max-w-3xl">
            <span className="inline-block rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
              {region.island}
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              {region.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-stone-200 sm:text-lg">
              {region.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Facts + Overview */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <div>
            <SectionHeader label="Gambaran" title="Tentang Wilayah Ini" />
            <p className="mt-6 text-base leading-8 text-stone-700">
              {region.description}
            </p>
          </div>

          <aside
            aria-label="Fakta wilayah"
            className="h-fit rounded-2xl border border-amber-950/8 bg-[linear-gradient(180deg,#fffbf2,white)] p-6"
          >
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
              Fakta Singkat
            </h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-medium text-stone-500">Pulau</dt>
                <dd className="mt-0.5 font-semibold text-stone-950">
                  {region.island}
                </dd>
              </div>
              {region.coordinates && (
                <div>
                  <dt className="font-medium text-stone-500">Koordinat</dt>
                  <dd className="mt-0.5 font-semibold text-stone-950">
                    {region.coordinates.lat.toFixed(4)}°,{" "}
                    {region.coordinates.lng.toFixed(4)}°
                  </dd>
                </div>
              )}
              <div>
                <dt className="font-medium text-stone-500">Budaya</dt>
                <dd className="mt-0.5 font-semibold text-stone-950">
                  {cultures.length} entri
                </dd>
              </div>
              <div>
                <dt className="font-medium text-stone-500">Kuliner</dt>
                <dd className="mt-0.5 font-semibold text-stone-950">
                  {foods.length} entri
                </dd>
              </div>
              <div>
                <dt className="font-medium text-stone-500">Destinasi</dt>
                <dd className="mt-0.5 font-semibold text-stone-950">
                  {places.length} entri
                </dd>
              </div>
              <div>
                <dt className="font-medium text-stone-500">Cerita</dt>
                <dd className="mt-0.5 font-semibold text-stone-950">
                  {stories.length} entri
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Culture */}
      <section
        aria-labelledby="region-culture-heading"
        className="border-t border-amber-950/8 bg-[linear-gradient(180deg,#fffbf2,white)]"
      >
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeader
            id="region-culture-heading"
            label="Budaya"
            title="Budaya Khas"
            href="/culture"
            linkText="Semua budaya"
          />
          {cultures.length > 0 ? (
            <ul
              role="list"
              aria-labelledby="region-culture-heading"
              className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {cultures.map((culture) => (
                <CultureCard key={culture.id} culture={culture} />
              ))}
            </ul>
          ) : (
            <div className="mt-10">
              <EmptySection message="Belum ada entri budaya untuk wilayah ini." />
            </div>
          )}
        </div>
      </section>

      {/* Food */}
      <section aria-labelledby="region-food-heading" className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeader
          id="region-food-heading"
          label="Kuliner"
          title="Makanan Khas"
          href="/food"
          linkText="Semua kuliner"
        />
        {foods.length > 0 ? (
          <ul
            role="list"
            aria-labelledby="region-food-heading"
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {foods.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </ul>
        ) : (
          <div className="mt-10">
            <EmptySection message="Belum ada entri kuliner untuk wilayah ini." />
          </div>
        )}
      </section>

      {/* Places */}
      <section
        aria-labelledby="region-places-heading"
        className="border-t border-amber-950/8 bg-[linear-gradient(180deg,#fffbf2,white)]"
      >
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeader
            id="region-places-heading"
            label="Destinasi"
            title="Tempat yang Menarik"
            href="/places"
            linkText="Semua destinasi"
          />
          {places.length > 0 ? (
            <ul
              role="list"
              aria-labelledby="region-places-heading"
              className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {places.map((place) => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </ul>
          ) : (
            <div className="mt-10">
              <EmptySection message="Belum ada destinasi untuk wilayah ini." />
            </div>
          )}
        </div>
      </section>

      {/* Stories */}
      <section aria-labelledby="region-stories-heading" className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeader
          id="region-stories-heading"
          label="Cerita"
          title="Cerita Terkait"
          href="/stories"
          linkText="Semua cerita"
        />
        {stories.length > 0 ? (
          <ul
            role="list"
            aria-labelledby="region-stories-heading"
            className="mt-10 flex flex-col gap-6"
          >
            {stories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </ul>
        ) : (
          <div className="mt-10">
            <EmptySection message="Belum ada cerita terkait untuk wilayah ini." />
          </div>
        )}
      </section>

      {/* Related regions */}
      {relatedRegions.length > 0 && (
        <section
          aria-labelledby="related-regions-heading"
          className="border-t border-amber-950/8 bg-[linear-gradient(180deg,#fffdf8,#fef9ef)]"
        >
          <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <SectionHeader
              id="related-regions-heading"
              label="Lanjutkan"
              title="Region Lainnya"
              href="/regions"
              linkText="Semua region"
            />
            <ul
              role="list"
              aria-labelledby="related-regions-heading"
              className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {relatedRegions.map((related) => (
                <RegionCard key={related.id} region={related} />
              ))}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}
