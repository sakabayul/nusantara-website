import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  CultureCard,
  FoodCard,
  StoryCard,
} from "@/components/content/entity-cards";
import {
  CulturalContextBlock,
  EmptySection,
  EntityFacts,
  EntityHero,
  RelatedRegionLink,
  SourcesBlock,
} from "@/components/content/entity-detail";
import { EntityImage } from "@/components/content/entity-image";
import { SectionHeader } from "@/components/content/section-header";
import { JsonLd } from "@/components/seo/json-ld";
import { buildEntityMetadata } from "@/lib/seo/entity-metadata";
import {
  buildBreadcrumbJsonLd,
  buildEntityGraph,
  buildPlaceJsonLd,
} from "@/lib/seo/json-ld";
import { getAllPlaces, getPlaceDetail } from "@/services";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const placeTypeLabels: Record<string, string> = {
  natural: "Alam",
  historical: "Sejarah",
  cultural: "Budaya",
  religious: "Religi",
  urban: "Urban",
  other: "Lainnya",
};

export async function generateStaticParams() {
  const places = await getAllPlaces();
  return places.map((place) => ({ slug: place.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPlaceDetail(slug);

  if (!data) {
    return { title: "Destinasi tidak ditemukan — Nusantara" };
  }

  return buildEntityMetadata({
    title: data.place.name,
    description: data.place.summary,
    path: `/places/${data.place.slug}`,
    image: data.place.images[0],
    type: "website",
  });
}

export default async function PlaceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const data = await getPlaceDetail(slug);

  if (!data) {
    notFound();
  }

  const { place, region, relatedCultures, relatedFoods, relatedStories } = data;
  const heroImage = place.images[0];
  const galleryImages = place.images.slice(1);

  const culturalContext =
    relatedCultures.length > 0
      ? `${place.name} terhubung dengan konteks budaya ${relatedCultures
          .map((c) => c.name)
          .join(", ")}${region ? ` di wilayah ${region.name}` : ""}. Destinasi ini menjadi titik temu antara lanskap, praktik budaya, dan pengalaman lokal.`
      : region
        ? `${place.name} berada di ${region.name} (${region.island}) dan menjadi bagian dari narasi tempat serta identitas wilayah tersebut.`
        : null;

  const hasRelated =
    Boolean(region) ||
    relatedCultures.length > 0 ||
    relatedFoods.length > 0 ||
    relatedStories.length > 0;

  return (
    <article>
      <JsonLd
        data={buildEntityGraph([
          buildPlaceJsonLd(place, region?.name),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Places", path: "/places" },
            { name: place.name, path: `/places/${place.slug}` },
          ]),
        ])}
      />

      <EntityHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Places", href: "/places" },
          { label: place.name },
        ]}
        badge={placeTypeLabels[place.type] ?? place.type}
        title={place.name}
        summary={place.summary}
        image={heroImage}
      />

      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <div>
            <SectionHeader label="Deskripsi" title="Tentang Tempat Ini" />
            <p className="mt-6 text-base leading-8 text-stone-700">
              {place.description}
            </p>

            {galleryImages.length > 0 && (
              <div className="mt-10">
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
                  Galeri
                </h2>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                  {galleryImages.map((image) => (
                    <li key={image.id}>
                      <EntityImage
                        media={image}
                        className="aspect-[4/3] w-full rounded-2xl"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <EntityFacts
            items={[
              {
                label: "Tipe",
                value: placeTypeLabels[place.type] ?? place.type,
              },
              ...(region
                ? [
                    {
                      label: "Wilayah",
                      value: (
                        <RelatedRegionLink
                          href={`/regions/${region.slug}`}
                          name={region.name}
                          island={region.island}
                        />
                      ),
                    },
                  ]
                : []),
              ...(place.coordinates
                ? [
                    {
                      label: "Koordinat",
                      value: `${place.coordinates.lat.toFixed(4)}°, ${place.coordinates.lng.toFixed(4)}°`,
                    },
                  ]
                : []),
              {
                label: "Sumber",
                value: `${place.sources.length} referensi`,
              },
            ]}
          />
        </div>
      </section>

      <section className="border-t border-amber-950/8 bg-[linear-gradient(180deg,#fffbf2,white)]">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:px-8">
          <CulturalContextBlock content={culturalContext} />
          <SourcesBlock sources={place.sources} />
        </div>
      </section>

      <section
        aria-labelledby="related-content-heading"
        className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <SectionHeader
          id="related-content-heading"
          label="Discovery"
          title="Konten Terkait"
        />

        {!hasRelated ? (
          <div className="mt-10">
            <EmptySection message="Belum ada konten terkait untuk destinasi ini." />
          </div>
        ) : (
          <div className="mt-10 space-y-12">
            {region && (
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
                  Wilayah
                </h3>
                <div className="mt-4">
                  <RelatedRegionLink
                    href={`/regions/${region.slug}`}
                    name={region.name}
                    island={region.island}
                  />
                </div>
              </div>
            )}

            {relatedCultures.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
                  Budaya terkait
                </h3>
                <ul
                  role="list"
                  className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {relatedCultures.map((culture) => (
                    <CultureCard key={culture.id} culture={culture} />
                  ))}
                </ul>
              </div>
            )}

            {relatedFoods.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
                  Kuliner terkait
                </h3>
                <ul
                  role="list"
                  className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {relatedFoods.map((food) => (
                    <FoodCard key={food.id} food={food} />
                  ))}
                </ul>
              </div>
            )}

            {relatedStories.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
                  Cerita terkait
                </h3>
                <ul role="list" className="mt-4 flex flex-col gap-6">
                  {relatedStories.map((story) => (
                    <StoryCard key={story.id} story={story} />
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </section>
    </article>
  );
}
