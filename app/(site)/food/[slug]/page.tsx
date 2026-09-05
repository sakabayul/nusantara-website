import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  CultureCard,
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
  buildFoodJsonLd,
} from "@/lib/seo/json-ld";
import { getAllFoods, getFoodDetail } from "@/services";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const foods = await getAllFoods();
  return foods.map((food) => ({ slug: food.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getFoodDetail(slug);

  if (!data) {
    return { title: "Kuliner tidak ditemukan — Nusantara" };
  }

  return buildEntityMetadata({
    title: data.food.name,
    description: data.food.summary,
    path: `/food/${data.food.slug}`,
    image: data.food.images[0],
    type: "article",
  });
}

export default async function FoodDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const data = await getFoodDetail(slug);

  if (!data) {
    notFound();
  }

  const { food, regions, relatedCultures, relatedStories } = data;
  const heroImage = food.images[0];
  const galleryImages = food.images.slice(1);
  const hasRelated =
    regions.length > 0 ||
    relatedCultures.length > 0 ||
    relatedStories.length > 0;

  return (
    <article>
      <JsonLd
        data={buildEntityGraph([
          buildFoodJsonLd(
            food,
            regions.map((region) => region.name)
          ),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Food", path: "/food" },
            { name: food.name, path: `/food/${food.slug}` },
          ]),
        ])}
      />

      <EntityHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Food", href: "/food" },
          { label: food.name },
        ]}
        badge="Kuliner"
        title={food.name}
        summary={food.summary}
        image={heroImage}
      />

      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <div>
            <SectionHeader label="Deskripsi" title="Tentang Hidangan Ini" />
            <p className="mt-6 text-base leading-8 text-stone-700">
              {food.description}
            </p>

            {food.ingredients && food.ingredients.length > 0 && (
              <div className="mt-8">
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
                  Bahan utama
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {food.ingredients.map((ingredient) => (
                    <li
                      key={ingredient}
                      className="rounded-full bg-amber-100 px-3 py-1 text-sm text-amber-900"
                    >
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>
            )}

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
                label: "Wilayah",
                value:
                  regions.length > 0
                    ? regions.map((r) => r.name).join(", ")
                    : "—",
              },
              {
                label: "Bahan",
                value: food.ingredients?.length
                  ? `${food.ingredients.length} item`
                  : "—",
              },
              {
                label: "Sumber",
                value: `${food.sources.length} referensi`,
              },
            ]}
          />
        </div>
      </section>

      <section className="border-t border-amber-950/8 bg-[linear-gradient(180deg,#fffbf2,white)]">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:px-8">
          <CulturalContextBlock
            content={food.culturalContext}
            emptyMessage="Konteks budaya untuk hidangan ini belum tersedia."
          />
          <SourcesBlock sources={food.sources} />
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
            <EmptySection message="Belum ada konten terkait untuk hidangan ini." />
          </div>
        ) : (
          <div className="mt-10 space-y-12">
            {regions.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
                  Wilayah
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {regions.map((region) => (
                    <RelatedRegionLink
                      key={region.id}
                      href={`/regions/${region.slug}`}
                      name={region.name}
                      island={region.island}
                    />
                  ))}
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
