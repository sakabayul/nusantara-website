import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { StoryCard } from "@/components/content/entity-cards";
import {
  EmptySection,
  SourcesBlock,
} from "@/components/content/entity-detail";
import { EntityImage } from "@/components/content/entity-image";
import { InlineEntityCard } from "@/components/content/inline-entity-card";
import { SectionHeader } from "@/components/content/section-header";
import { JsonLd } from "@/components/seo/json-ld";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buildEntityMetadata } from "@/lib/seo/entity-metadata";
import {
  buildBreadcrumbJsonLd,
  buildEntityGraph,
  buildStoryJsonLd,
} from "@/lib/seo/json-ld";
import { getAllStories, getStoryDetail } from "@/services";
import type { ReferencedEntity } from "@/services";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const stories = await getAllStories();
  return stories.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getStoryDetail(slug);

  if (!data) {
    return { title: "Cerita tidak ditemukan — Nusantara" };
  }

  return buildEntityMetadata({
    title: data.story.title,
    description: data.story.excerpt,
    path: `/stories/${data.story.slug}`,
    image: data.story.heroImage,
    type: "article",
    publishedTime: data.story.publishedAt,
  });
}

function splitParagraphs(body: string) {
  return body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function buildNarrativeBlocks(
  paragraphs: string[],
  entities: ReferencedEntity[]
) {
  const blocks: Array<
    | { type: "paragraph"; text: string }
    | { type: "entity"; reference: ReferencedEntity }
  > = [];

  const queue = [...entities];

  paragraphs.forEach((paragraph, index) => {
    blocks.push({ type: "paragraph", text: paragraph });

    if (queue.length > 0 && index < paragraphs.length - 1) {
      const next = queue.shift();
      if (next) {
        blocks.push({ type: "entity", reference: next });
      }
    }
  });

  // If only one paragraph, still surface the first entity inline.
  if (paragraphs.length <= 1 && queue.length > 0) {
    const next = queue.shift();
    if (next) {
      blocks.push({ type: "entity", reference: next });
    }
  }

  return { blocks, remainingEntities: queue };
}

export default async function StoryDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const data = await getStoryDetail(slug);

  if (!data) {
    notFound();
  }

  const { story, referencedEntities, relatedStories } = data;
  const paragraphs = splitParagraphs(story.body);
  const { blocks, remainingEntities } = buildNarrativeBlocks(
    paragraphs,
    referencedEntities
  );

  return (
    <article>
      <JsonLd
        data={buildEntityGraph([
          buildStoryJsonLd(story),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Stories", path: "/stories" },
            { name: story.title, path: `/stories/${story.slug}` },
          ]),
        ])}
      />

      <header className="relative isolate min-h-[70vh] overflow-hidden bg-stone-950 sm:min-h-[75vh]">
        <div className="absolute inset-0">
          <EntityImage
            media={story.heroImage}
            priority
            className="h-full w-full"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(28,25,23,0.94)_0%,rgba(28,25,23,0.45)_50%,rgba(28,25,23,0.25)_100%)]"
        />

        <div className="relative mx-auto flex min-h-[70vh] w-full max-w-4xl flex-col justify-end px-4 py-12 sm:min-h-[75vh] sm:px-6 sm:py-16 lg:px-8">
          <Breadcrumbs
            variant="light"
            items={[
              { label: "Home", href: "/" },
              { label: "Stories", href: "/stories" },
              { label: story.title },
            ]}
          />

          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.28em] text-amber-200">
            Cerita
          </p>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            {story.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-200 sm:text-lg">
            {story.excerpt}
          </p>
          <p className="mt-6 text-sm text-stone-300">
            Dipublikasikan{" "}
            {new Date(story.publishedAt).toLocaleDateString("id-ID", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </header>

      <div className="border-b border-amber-950/8 bg-[linear-gradient(180deg,#fffdf8,white)]">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16 lg:px-8">
          <div className="mx-auto w-full max-w-2xl lg:mx-0">
            <div className="space-y-6 text-lg leading-8 text-stone-700 sm:text-xl sm:leading-9">
              {blocks.map((block, index) =>
                block.type === "paragraph" ? (
                  <p key={`p-${index}`}>{block.text}</p>
                ) : (
                  <InlineEntityCard
                    key={`e-${block.reference.kind}-${block.reference.entity.id}`}
                    reference={block.reference}
                  />
                )
              )}
            </div>

            {remainingEntities.length > 0 && (
              <div className="mt-10 space-y-4 lg:hidden">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
                  Juga disinggung
                </p>
                {remainingEntities.map((reference) => (
                  <InlineEntityCard
                    key={`more-${reference.kind}-${reference.entity.id}`}
                    reference={reference}
                    className="my-0"
                  />
                ))}
              </div>
            )}
          </div>

          <aside className="hidden lg:block" aria-label="Entitas dalam cerita">
            <div className="sticky top-24 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
                Dalam cerita ini
              </p>
              {referencedEntities.length > 0 ? (
                referencedEntities.map((reference) => (
                  <InlineEntityCard
                    key={`side-${reference.kind}-${reference.entity.id}`}
                    reference={reference}
                    className="my-0"
                  />
                ))
              ) : (
                <EmptySection message="Tidak ada entitas terkait yang ditandai." />
              )}
            </div>
          </aside>
        </div>
      </div>

      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-3xl">
          <SourcesBlock sources={story.sources} />
        </div>
      </section>

      <section
        aria-labelledby="related-stories-heading"
        className="border-t border-amber-950/8 bg-[linear-gradient(180deg,#fffbf2,white)]"
      >
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeader
            id="related-stories-heading"
            label="Lanjutkan membaca"
            title="Cerita Terkait"
            href="/stories"
            linkText="Semua cerita"
          />

          {relatedStories.length > 0 ? (
            <ul role="list" className="mt-10 flex flex-col gap-6">
              {relatedStories.map((related) => (
                <StoryCard key={related.id} story={related} />
              ))}
            </ul>
          ) : (
            <div className="mt-10">
              <EmptySection message="Belum ada rekomendasi cerita terkait." />
            </div>
          )}
        </div>
      </section>
    </article>
  );
}
