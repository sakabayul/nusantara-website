import Link from "next/link";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Button } from "@/components/ui/button";

type EntityNotFoundProps = {
  entityLabel: string;
  indexHref: string;
  indexLabel: string;
  recoveryLinks?: Array<{ href: string; label: string }>;
};

export function EntityNotFound({
  entityLabel,
  indexHref,
  indexLabel,
  recoveryLinks = [],
}: EntityNotFoundProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: indexLabel, href: indexHref },
          { label: "Tidak ditemukan" },
        ]}
      />

      <div className="mt-10 max-w-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
          404
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">
          {entityLabel} tidak ditemukan
        </h1>
        <p className="mt-4 text-base leading-relaxed text-stone-600">
          Konten yang Anda cari tidak ada atau mungkin sudah dipindahkan. Coba
          jelajahi entri lain sebagai jalan kembali ke discovery loop.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild className="bg-stone-950 text-stone-50 hover:bg-stone-800">
            <Link href={indexHref}>{indexLabel}</Link>
          </Button>
          {indexHref !== "/explore" && (
            <Button asChild variant="outline">
              <Link href="/explore">Ke Explore</Link>
            </Button>
          )}
          <Button asChild variant="outline">
            <Link href="/">Kembali ke Home</Link>
          </Button>
        </div>
      </div>

      {recoveryLinks.length > 0 && (
        <nav aria-label={`${entityLabel} tersedia`} className="mt-12">
          <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
            Coba yang lain
          </h2>
          <ul className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
            {recoveryLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex rounded-full border border-amber-950/10 bg-white px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-amber-50 hover:text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
