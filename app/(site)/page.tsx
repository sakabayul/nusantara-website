import Link from "next/link";

import { Button } from "@/components/ui/button";
import { EntityImage } from "@/components/content/entity-image";
import {
  getAllRegions,
  getAllCultures,
  getAllFoods,
  getAllPlaces,
  getLatestStories,
} from "@/services";
import type { Region, Culture, Food, Place, Story } from "@/types/domain";

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className="size-4 transition-transform group-hover:translate-x-0.5"
    >
      <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SectionHeader({
  label,
  title,
  href,
  linkText,
}: {
  label: string;
  title: string;
  href?: string;
  linkText?: string;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
          {label}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-950 sm:text-3xl">
          {title}
        </h2>
      </div>
      {href && linkText && (
        <Link
          href={href}
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-amber-800 hover:text-amber-950"
        >
          {linkText}
          <ArrowIcon />
        </Link>
      )}
    </div>
  );
}

function RegionCard({ region }: { region: Region }) {
  return (
    <Link
      href={`/regions/${region.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-amber-950/8 bg-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
    >
      <EntityImage
        media={region.coverImage}
        className="aspect-[4/3] w-full rounded-t-2xl"
      />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="inline-block w-fit rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
          {region.island}
        </span>
        <h3 className="text-lg font-semibold tracking-tight text-stone-950 group-hover:text-amber-900">
          {region.name}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-stone-600">
          {region.summary}
        </p>
      </div>
    </Link>
  );
}

function CultureCard({ culture }: { culture: Culture }) {
  const typeLabels: Record<string, string> = {
    tradition: "Tradisi",
    art: "Seni",
    music: "Musik",
    dance: "Tarian",
    ceremony: "Upacara",
    craft: "Kerajinan",
    language: "Bahasa",
    other: "Lainnya",
  };

  return (
    <Link
      href={`/culture/${culture.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-amber-950/8 bg-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
    >
      {culture.images[0] && (
        <EntityImage
          media={culture.images[0]}
          className="aspect-[3/2] w-full rounded-t-2xl"
        />
      )}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="inline-block w-fit rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-medium text-rose-700">
          {typeLabels[culture.type] ?? culture.type}
        </span>
        <h3 className="text-base font-semibold tracking-tight text-stone-950 group-hover:text-amber-900">
          {culture.name}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-stone-600">
          {culture.summary}
        </p>
      </div>
    </Link>
  );
}

function FoodCard({ food }: { food: Food }) {
  return (
    <Link
      href={`/food/${food.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-amber-950/8 bg-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
    >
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
    </Link>
  );
}

function PlaceCard({ place }: { place: Place }) {
  const typeLabels: Record<string, string> = {
    natural: "Alam",
    historical: "Sejarah",
    cultural: "Budaya",
    religious: "Religi",
    urban: "Urban",
    other: "Lainnya",
  };

  return (
    <Link
      href={`/places/${place.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-amber-950/8 bg-white shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
    >
      {place.images[0] && (
        <EntityImage
          media={place.images[0]}
          className="aspect-[3/2] w-full rounded-t-2xl"
        />
      )}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="inline-block w-fit rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
          {typeLabels[place.type] ?? place.type}
        </span>
        <h3 className="text-base font-semibold tracking-tight text-stone-950 group-hover:text-amber-900">
          {place.name}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-stone-600">
          {place.summary}
        </p>
      </div>
    </Link>
  );
}

function StoryCard({ story }: { story: Story }) {
  return (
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
        <span className="inline-flex items-center gap-1 text-sm font-medium text-amber-800 group-hover:text-amber-950">
          Baca cerita
          <ArrowIcon />
        </span>
      </div>
    </Link>
  );
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <p className="text-3xl font-bold tracking-tight text-amber-800 sm:text-4xl">
        {value}
      </p>
      <p className="text-sm text-stone-600">{label}</p>
    </div>
  );
}

export default async function HomePage() {
  const [regions, cultures, foods, places, stories] = await Promise.all([
    getAllRegions(),
    getAllCultures(),
    getAllFoods(),
    getAllPlaces(),
    getLatestStories(4),
  ]);

  return (
    <div className="flex flex-col">
      <section className="relative isolate overflow-hidden bg-[linear-gradient(160deg,#451a03_0%,#78350f_40%,#92400e_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[url('/images/pattern-batik.svg')] bg-[length:260px] bg-repeat opacity-[0.04]"
        />

        <div className="mx-auto flex min-h-[min(85vh,680px)] w-full max-w-7xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-300/90 sm:text-sm">
            Explore Indonesia
          </p>

          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Discover the Stories{" "}
            <span className="text-amber-300">Behind Indonesia</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-amber-100/80 sm:text-lg">
            Jelajahi kekayaan budaya, kuliner, destinasi, dan cerita dari
            berbagai penjuru Nusantara dalam satu platform editorial yang
            informatif dan mudah diakses.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="bg-amber-500 text-stone-950 hover:bg-amber-400">
              <Link href="/explore">
                Mulai Jelajahi
                <ArrowIcon />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-amber-300/30 bg-transparent text-amber-100 hover:bg-amber-300/10 hover:text-white"
            >
              <Link href="/regions">Lihat Semua Region</Link>
            </Button>
          </div>

          <div className="mt-14 flex flex-wrap justify-center gap-6 text-sm text-amber-200/70">
            <span>{regions.length} Region</span>
            <span aria-hidden="true" className="text-amber-700">
              |
            </span>
            <span>{cultures.length} Budaya</span>
            <span aria-hidden="true" className="text-amber-700">
              |
            </span>
            <span>{foods.length} Kuliner</span>
            <span aria-hidden="true" className="text-amber-700">
              |
            </span>
            <span>{places.length} Destinasi</span>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeader
          label="Region"
          title="Jelajahi Wilayah Indonesia"
          href="/regions"
          linkText="Lihat semua region"
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {regions.map((region) => (
            <RegionCard key={region.id} region={region} />
          ))}
        </div>
      </section>

      <section className="bg-[linear-gradient(180deg,#fffbf2,white)]">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeader
            label="Budaya"
            title="Kekayaan Budaya Nusantara"
            href="/culture"
            linkText="Semua budaya"
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cultures.map((culture) => (
              <CultureCard key={culture.id} culture={culture} />
            ))}
          </div>

          <div className="mt-20">
            <SectionHeader
              label="Kuliner"
              title="Cita Rasa Indonesia"
              href="/food"
              linkText="Semua kuliner"
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {foods.map((food) => (
                <FoodCard key={food.id} food={food} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeader
          label="Destinasi"
          title="Tempat yang Menginspirasi"
          href="/places"
          linkText="Semua destinasi"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {places.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>

        <div className="mt-20">
          <SectionHeader
            label="Cerita"
            title="Kisah dari Nusantara"
            href="/stories"
            linkText="Semua cerita"
          />
          <div className="mt-10 flex flex-col gap-6">
            {stories.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-amber-950/8 bg-[linear-gradient(180deg,#fffdf8,#fef9ef)]">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
              Nusantara dalam Angka
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-stone-950 sm:text-3xl">
              Indonesia yang Tak Terbatas
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
            <StatItem value="17,000+" label="Pulau" />
            <StatItem value="1,300+" label="Suku Bangsa" />
            <StatItem value="700+" label="Bahasa Daerah" />
            <StatItem value="5,300+" label="Kuliner Tradisional" />
          </div>

          <div className="mt-12 text-center">
            <Button asChild size="lg" className="bg-stone-950 text-stone-50 hover:bg-stone-800">
              <Link href="/explore">
                Mulai Eksplorasi
                <ArrowIcon />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
