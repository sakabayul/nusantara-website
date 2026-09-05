import type { Metadata } from "next";
import Link from "next/link";

import { StoryCard } from "@/components/content/entity-cards";
import { EntityImage } from "@/components/content/entity-image";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { getAllStories } from "@/services";

export const metadata: Metadata = {
  title: "Stories — Nusantara",
  description:
    "Baca cerita editorial tentang budaya, kuliner, destinasi, dan warisan Indonesia.",
};

export default async function StoriesIndexPage() {
  const stories = await getAllStories();
  const [featured, ...rest] = [...stories].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Stories" },
        ]}
      />

      <header className="mt-6 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
          Editorial
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">
          Cerita dari Nusantara
        </h1>
        <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg">
          Bacaan panjang yang menghubungkan wilayah, budaya, kuliner, dan
          destinasi lewat narasi yang tenang dan kaya konteks.
        </p>
      </header>

      {featured && (
        <section aria-labelledby="featured-story-heading" className="mt-12">
          <h2 id="featured-story-heading" className="sr-only">
            Cerita unggulan
          </h2>
          <Link
            href={`/stories/${featured.slug}`}
            className="group grid overflow-hidden rounded-3xl border border-amber-950/8 bg-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40 lg:grid-cols-[1.2fr_1fr]"
          >
            <EntityImage
              media={featured.heroImage}
              priority
              className="aspect-[16/10] w-full lg:aspect-auto lg:min-h-[360px]"
            />
            <div className="flex flex-col justify-center gap-4 p-6 sm:p-8 lg:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
                Featured
              </p>
              <p className="text-xs font-medium text-stone-500">
                {new Date(featured.publishedAt).toLocaleDateString("id-ID", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <h3 className="text-2xl font-semibold leading-snug tracking-tight text-stone-950 group-hover:text-amber-900 sm:text-3xl">
                {featured.title}
              </h3>
              <p className="text-base leading-relaxed text-stone-600">
                {featured.excerpt}
              </p>
              <span className="text-sm font-medium text-amber-800 group-hover:text-amber-950">
                Baca cerita
              </span>
            </div>
          </Link>
        </section>
      )}

      {rest.length > 0 && (
        <section aria-labelledby="all-stories-heading" className="mt-16">
          <h2
            id="all-stories-heading"
            className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900"
          >
            Semua cerita
          </h2>
          <ul role="list" className="mt-6 flex flex-col gap-6">
            {rest.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </ul>
        </section>
      )}

      {!featured && (
        <p className="mt-12 rounded-2xl border border-dashed border-amber-950/15 bg-amber-50/50 px-5 py-8 text-sm text-stone-600">
          Belum ada cerita yang dipublikasikan.
        </p>
      )}
    </div>
  );
}
