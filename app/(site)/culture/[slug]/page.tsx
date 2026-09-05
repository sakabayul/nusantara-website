import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  FoodCard,
  PlaceCard,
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
  buildCultureJsonLd,
  buildEntityGraph,
} from "@/lib/seo/json-ld";
import { getAllCultures, getCultureDetail } from "@/services";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const cultureTypeLabels: Record<string, string> = {
  tradition: "Tradisi",
  art: "Seni",
  music: "Musik",
  dance: "Tarian",
  ceremony: "Upacara",
  craft: "Kerajinan",
  language: "Bahasa",
  other: "Lainnya",
};

export async function generateStaticParams() {
  const cultures = await getAllCultures();
  return cultures.map((culture) => ({ slug: culture.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getCultureDetail(slug);

  if (!data) {
    return { title: "Budaya tidak ditemukan — Nusantara" };
  }

  return buildEntityMetadata({
    title: data.culture.name,
    description: data.culture.summary,
    path: `/culture/${data.culture.slug}`,
    image: data.culture.images[0],
    type: "article",
  });
}

export default async function CultureDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const data = await getCultureDetail(slug);

  if (!data) {
    notFound();
  }

  const { culture, region, relatedFoods, relatedPlaces, relatedStories } = data;
  const heroImage = culture.images[0];
  const galleryImages = culture.images.slice(1);
  const culturalContext = region
    ? `${culture.name} hidup dalam konteks budaya ${region.name} di Pulau ${region.island}. Sebagai ${cultureTypeLabels[culture.type]?.toLowerCase() ?? culture.type}, entitas ini menjadi bagian dari jaringan warisan lokal yang saling terhubung dengan kuliner, tempat, dan cerita di wilayah tersebut.`
    : culture.description;

  const hasRelated =
    relatedFoods.length > 0 ||
    relatedPlaces.length > 0 ||
    relatedStories.length > 0 ||
    Boolean(region);

  return (
    <article>
      <JsonLd
        data={buildEntityGraph([
          buildCultureJsonLd(culture, region?.name),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Culture", path: "/culture" },
            { name: culture.name, path: `/culture/${culture.slug}` },
          ]),
        ])}
      />

      <EntityHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Culture", href: "/culture" },
          { label: culture.name },
        ]}
        badge={cultureTypeLabels[culture.type] ?? culture.type}
        title={culture.name}
        summary={culture.summary}
        image={heroImage}
      />

      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <div>
            <SectionHeader label="Deskripsi" title="Tentang Budaya Ini" />
            <p className="mt-6 text-base leading-8 text-stone-700">
              {culture.description}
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
                value: cultureTypeLabels[culture.type] ?? culture.type,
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
              {
                label: "Sumber",
                value: `${culture.sources.length} referensi`,
              },
            ]}
          />
        </div>
      </section>

      <section className="border-t border-amber-950/8 bg-[linear-gradient(180deg,#fffbf2,white)]">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:px-8">
          <CulturalContextBlock content={culturalContext} />
          <SourcesBlock sources={culture.sources} />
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
            <EmptySection message="Belum ada konten terkait untuk budaya ini." />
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

            {relatedPlaces.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
                  Destinasi terkait
                </h3>
                <ul
                  role="list"
                  className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {relatedPlaces.map((place) => (
                    <PlaceCard key={place.id} place={place} />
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
