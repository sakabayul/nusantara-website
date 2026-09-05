import Link from "next/link";

const exploreLinks = [
  { href: "/regions", label: "Regions" },
  { href: "/culture", label: "Culture" },
  { href: "/food", label: "Food" },
  { href: "/places", label: "Places" },
  { href: "/stories", label: "Stories" },
];

const utilityLinks = [
  { href: "/explore", label: "Explore" },
  { href: "/search", label: "Search" },
  { href: "/about", label: "About / Methodology" },
];

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="rounded-md text-sm text-stone-600 transition-colors hover:text-stone-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
    >
      {label}
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-amber-950/10 bg-[linear-gradient(180deg,#fffdf8,white)]">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-8 lg:py-16">
        <div className="max-w-md">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-amber-800">
            Explore Indonesia
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-stone-950">
            Nusantara
          </h2>
          <p className="mt-4 text-sm leading-7 text-stone-600">
            Platform editorial untuk menjelajahi region, budaya, kuliner,
            destinasi, dan cerita Indonesia dengan struktur informasi yang
            rapi, kaya konteks, dan mudah diakses.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
            Explore
          </h3>
          <nav aria-label="Footer explore links" className="mt-4 flex flex-col gap-3">
            {exploreLinks.map((link) => (
              <FooterLink key={link.href} {...link} />
            ))}
          </nav>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-900">
            Information
          </h3>
          <nav
            aria-label="Footer information links"
            className="mt-4 flex flex-col gap-3"
          >
            {utilityLinks.map((link) => (
              <FooterLink key={link.href} {...link} />
            ))}
          </nav>
          <p className="mt-6 text-xs leading-6 text-stone-500">
            Built with an editorial-first approach, generous whitespace, and
            accessible navigation for all devices.
          </p>
        </div>
      </div>
    </footer>
  );
}
