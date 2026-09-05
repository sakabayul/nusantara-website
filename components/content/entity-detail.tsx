import Link from "next/link";
import type { ReactNode } from "react";

import { EntityImage } from "@/components/content/entity-image";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/ui/breadcrumbs";
import type { Media, Source } from "@/types/domain";

export function EmptySection({ message }: { message: string }) {
  return (
    <p className="rounded-2xl border border-dashed border-amber-950/15 bg-amber-50/50 px-5 py-8 text-sm leading-relaxed text-stone-600">
      {message}
    </p>
  );
}

export function EntityHero({
  breadcrumbs,
  badge,
  title,
  summary,
  image,
}: {
  breadcrumbs: BreadcrumbItem[];
  badge?: string;
  title: string;
  summary: string;
  image?: Media;
}) {
  return (
    <section className="relative isolate min-h-[420px] overflow-hidden bg-stone-950 sm:min-h-[480px]">
      {image ? (
        <div className="absolute inset-0">
          <EntityImage media={image} priority className="h-full w-full" />
        </div>
      ) : null}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(28,25,23,0.92)_0%,rgba(28,25,23,0.45)_55%,rgba(28,25,23,0.25)_100%)]"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <Breadcrumbs variant="light" items={breadcrumbs} />

        <div className="mt-8 max-w-3xl">
          {badge ? (
            <span className="inline-block rounded-full bg-amber-500/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
              {badge}
            </span>
          ) : null}
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-stone-200 sm:text-lg">
            {summary}
          </p>
        </div>
      </div>
    </section>
  );
}

export function EntityFacts({
  title = "Fakta Singkat",
  items,
}: {
  title?: string;
  items: Array<{ label: string; value: ReactNode }>;
}) {
  return (
    <aside
      aria-label={title}
      className="h-fit rounded-2xl border border-amber-950/8 bg-[linear-gradient(180deg,#fffbf2,white)] p-6"
    >
      <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
        {title}
      </h2>
      <dl className="mt-4 space-y-4 text-sm">
        {items.map((item) => (
          <div key={item.label}>
            <dt className="font-medium text-stone-500">{item.label}</dt>
            <dd className="mt-0.5 font-semibold text-stone-950">{item.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

export function CulturalContextBlock({
  content,
  emptyMessage = "Konteks budaya untuk entitas ini belum tersedia.",
}: {
  content?: string | null;
  emptyMessage?: string;
}) {
  return (
    <section
      aria-labelledby="cultural-context-heading"
      className="rounded-2xl border border-amber-950/8 bg-[linear-gradient(180deg,#fffbf2,white)] p-6 sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
        Konteks
      </p>
      <h2
        id="cultural-context-heading"
        className="mt-2 text-xl font-semibold tracking-tight text-stone-950 sm:text-2xl"
      >
        Cultural Context
      </h2>
      {content ? (
        <p className="mt-4 text-base leading-8 text-stone-700">{content}</p>
      ) : (
        <div className="mt-4">
          <EmptySection message={emptyMessage} />
        </div>
      )}
    </section>
  );
}

export function SourcesBlock({ sources }: { sources: Source[] }) {
  return (
    <section
      aria-labelledby="sources-heading"
      className="rounded-2xl border border-amber-950/8 bg-white p-6 sm:p-8"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
        Attribution
      </p>
      <h2
        id="sources-heading"
        className="mt-2 text-xl font-semibold tracking-tight text-stone-950 sm:text-2xl"
      >
        Sources
      </h2>

      {sources.length > 0 ? (
        <ul className="mt-6 space-y-4">
          {sources.map((source) => (
            <li
              key={source.id}
              className="border-b border-amber-950/8 pb-4 last:border-b-0 last:pb-0"
            >
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-stone-950 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
              >
                {source.title}
              </a>
              <p className="mt-1 text-sm text-stone-600">
                {source.publisher}
                {" · "}
                Diakses{" "}
                {new Date(source.accessedAt).toLocaleDateString("id-ID", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              {(source.license || source.notes) && (
                <p className="mt-1 text-xs text-stone-500">
                  {[source.license, source.notes].filter(Boolean).join(" — ")}
                </p>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4">
          <EmptySection message="Sumber attribution untuk konten ini belum ditambahkan." />
        </div>
      )}
    </section>
  );
}

export function RelatedRegionLink({
  href,
  name,
  island,
}: {
  href: string;
  name: string;
  island?: string;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 rounded-full border border-amber-950/10 bg-amber-50 px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-amber-100 hover:text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
    >
      {name}
      {island ? (
        <span className="text-xs font-normal text-amber-800">{island}</span>
      ) : null}
    </Link>
  );
}
