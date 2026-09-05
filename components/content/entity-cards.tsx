import Link from "next/link";

import { EntityImage } from "@/components/content/entity-image";
import type { Culture, Food, Place, Story } from "@/types/domain";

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

const placeTypeLabels: Record<string, string> = {
  natural: "Alam",
  historical: "Sejarah",
  cultural: "Budaya",
  religious: "Religi",
  urban: "Urban",
  other: "Lainnya",
};

function CardShell({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li className="list-none">
      <Link
        href={href}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-amber-950/8 bg-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
      >
        {children}
      </Link>
    </li>
  );
}

export function CultureCard({ culture }: { culture: Culture }) {
  return (
    <CardShell href={`/culture/${culture.slug}`}>
      {culture.images[0] && (
        <EntityImage
          media={culture.images[0]}
          className="aspect-[3/2] w-full rounded-t-2xl"
        />
      )}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="inline-block w-fit rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-medium text-rose-700">
          {cultureTypeLabels[culture.type] ?? culture.type}
        </span>
        <h3 className="text-base font-semibold tracking-tight text-stone-950 group-hover:text-amber-900">
          {culture.name}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-stone-600">
          {culture.summary}
        </p>
      </div>
    </CardShell>
  );
}

export function FoodCard({ food }: { food: Food }) {
  return (
    <CardShell href={`/food/${food.slug}`}>
      {food.images[0] && (
        <EntityImage
          media={food.images[0]}
          className="aspect-[3/2] w-full rounded-t-2xl"
        />
      )}
      <div className="flex flex-1 flex-col gap-2 p-5">
        {food.ingredients && food.ingredients.length > 0 && (
          <p className="text-xs font-medium text-stone-500">
            {food.ingredients.slice(0, 3).join(" · ")}
          </p>
        )}
        <h3 className="text-base font-semibold tracking-tight text-stone-950 group-hover:text-amber-900">
          {food.name}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-stone-600">
          {food.summary}
        </p>
      </div>
    </CardShell>
  );
}

export function PlaceCard({ place }: { place: Place }) {
  return (
    <CardShell href={`/places/${place.slug}`}>
      {place.images[0] && (
        <EntityImage
          media={place.images[0]}
          className="aspect-[3/2] w-full rounded-t-2xl"
        />
      )}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="inline-block w-fit rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
          {placeTypeLabels[place.type] ?? place.type}
        </span>
        <h3 className="text-base font-semibold tracking-tight text-stone-950 group-hover:text-amber-900">
          {place.name}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-stone-600">
          {place.summary}
        </p>
      </div>
    </CardShell>
  );
}

export function StoryCard({ story }: { story: Story }) {
  return (
    <li className="list-none">
      <Link
        href={`/stories/${story.slug}`}
        className="group flex flex-col overflow-hidden rounded-2xl border border-amber-950/8 bg-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40 sm:flex-row"
      >
        <EntityImage
          media={story.heroImage}
          className="aspect-[16/9] w-full shrink-0 rounded-t-2xl sm:aspect-[4/3] sm:w-56 sm:rounded-l-2xl sm:rounded-tr-none"
        />
        <div className="flex flex-1 flex-col justify-center gap-3 p-5 sm:p-6">
          <p className="text-xs font-medium text-stone-500">
            {new Date(story.publishedAt).toLocaleDateString("id-ID", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <h3 className="text-lg font-semibold leading-snug tracking-tight text-stone-950 group-hover:text-amber-900">
            {story.title}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-stone-600">
            {story.excerpt}
          </p>
        </div>
      </Link>
    </li>
  );
}
