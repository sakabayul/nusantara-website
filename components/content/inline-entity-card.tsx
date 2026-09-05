import Link from "next/link";

import { EntityImage } from "@/components/content/entity-image";
import type { ReferencedEntity } from "@/services";

const kindLabels: Record<ReferencedEntity["kind"], string> = {
  culture: "Budaya",
  food: "Kuliner",
  place: "Destinasi",
  region: "Wilayah",
};

const kindBadgeClass: Record<ReferencedEntity["kind"], string> = {
  culture: "bg-rose-100 text-rose-700",
  food: "bg-amber-100 text-amber-800",
  place: "bg-emerald-100 text-emerald-700",
  region: "bg-sky-100 text-sky-800",
};

function getHref(ref: ReferencedEntity) {
  switch (ref.kind) {
    case "culture":
      return `/culture/${ref.entity.slug}`;
    case "food":
      return `/food/${ref.entity.slug}`;
    case "place":
      return `/places/${ref.entity.slug}`;
    case "region":
      return `/regions/${ref.entity.slug}`;
  }
}

function getTitle(ref: ReferencedEntity) {
  return ref.entity.name;
}

function getSummary(ref: ReferencedEntity) {
  return ref.entity.summary;
}

function getImage(ref: ReferencedEntity) {
  if (ref.kind === "region") return ref.entity.coverImage;
  return ref.entity.images[0];
}

export function InlineEntityCard({
  reference,
  className,
}: {
  reference: ReferencedEntity;
  className?: string;
}) {
  const image = getImage(reference);

  return (
    <aside
      className={`not-prose my-8 overflow-hidden rounded-2xl border border-amber-950/10 bg-[linear-gradient(180deg,#fffbf2,white)] shadow-sm ${className ?? ""}`}
      aria-label={`${kindLabels[reference.kind]} terkait: ${getTitle(reference)}`}
    >
      <Link
        href={getHref(reference)}
        className="group grid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40 sm:grid-cols-[140px_minmax(0,1fr)]"
      >
        {image ? (
          <EntityImage
            media={image}
            className="aspect-[16/10] w-full sm:aspect-auto sm:min-h-full sm:rounded-l-2xl sm:rounded-tr-none"
          />
        ) : (
          <div className="min-h-28 bg-stone-200 sm:min-h-full" />
        )}
        <div className="flex flex-col justify-center gap-2 p-4 sm:p-5">
          <span
            className={`inline-flex w-fit rounded-full px-2.5 py-0.5 text-xs font-medium ${kindBadgeClass[reference.kind]}`}
          >
            {kindLabels[reference.kind]}
          </span>
          <p className="text-base font-semibold tracking-tight text-stone-950 group-hover:text-amber-900">
            {getTitle(reference)}
          </p>
          <p className="line-clamp-2 text-sm leading-relaxed text-stone-600">
            {getSummary(reference)}
          </p>
          <span className="text-sm font-medium text-amber-800 group-hover:text-amber-950">
            Jelajahi lebih lanjut
          </span>
        </div>
      </Link>
    </aside>
  );
}
