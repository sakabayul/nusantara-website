'use client'

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { SearchBar } from "@/features/search/search-bar";
import { cn } from "@/lib/utils";

type NavItem = {
  href: string;
  label: string;
};

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/explore", label: "Explore" },
  { href: "/regions", label: "Regions" },
  { href: "/culture", label: "Culture" },
  { href: "/food", label: "Food" },
  { href: "/places", label: "Places" },
  { href: "/stories", label: "Stories" },
];

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="size-5"
    >
      <path d="M4 7h16" strokeLinecap="round" />
      <path d="M4 12h16" strokeLinecap="round" />
      <path d="M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="size-4"
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" strokeLinecap="round" />
    </svg>
  );
}

function MobileNavLink({
  href,
  label,
  active,
  onNavigate,
}: NavItem & {
  active: boolean;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-3xl px-4 py-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40",
        active
          ? "bg-amber-900 text-amber-50"
          : "text-stone-700 hover:bg-amber-100 hover:text-stone-950"
      )}
    >
      {label}
    </Link>
  );
}

function DesktopNavLink({ href, label, active }: NavItem & { active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-full px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40",
        active
          ? "bg-amber-100 text-stone-950"
          : "text-stone-600 hover:bg-amber-50 hover:text-stone-950"
      )}
    >
      {label}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavId = useId();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) {
        return;
      }

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      menuButtonRef.current?.focus();
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-amber-950/10 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex min-h-18 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="rounded-2xl px-2 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
          aria-label="Nusantara homepage"
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-[linear-gradient(135deg,#92400e,#b45309,#f59e0b)] text-sm font-semibold tracking-[0.2em] text-amber-50">
              N
            </div>
            <div className="space-y-0.5">
              <p className="text-xs font-medium uppercase tracking-[0.28em] text-amber-800">
                Explore Indonesia
              </p>
              <p className="text-lg font-semibold tracking-tight text-stone-950">
                Nusantara
              </p>
            </div>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <DesktopNavLink
              key={item.href}
              {...item}
              active={isActivePath(pathname, item.href)}
            />
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden w-64 xl:w-80 lg:block">
            <SearchBar variant="header" />
          </div>

          <Button
            asChild
            variant="outline"
            size="icon"
            className="border-amber-950/15 bg-amber-50/70 text-stone-800 hover:bg-amber-100 lg:hidden"
            aria-label="Buka halaman pencarian"
          >
            <Link href="/search">
              <SearchIcon />
            </Link>
          </Button>

          <Button
            ref={menuButtonRef}
            type="button"
            variant="outline"
            size="icon"
            className="border-amber-950/15 bg-amber-50/70 text-stone-900 hover:bg-amber-100 lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileNavId}
            aria-label={mobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            <MenuIcon />
          </Button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div className="lg:hidden">
          <button
            type="button"
            className="fixed inset-0 z-40 bg-stone-950/40"
            aria-label="Tutup menu navigasi"
            tabIndex={-1}
            onClick={() => setMobileMenuOpen(false)}
          />
          <div
            ref={panelRef}
            id={mobileNavId}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col border-l border-amber-950/10 bg-[linear-gradient(180deg,#fffaf2,white)] p-6 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.28em] text-amber-800">
                  Explore Indonesia
                </p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-stone-950">
                  Menu
                </h2>
              </div>
              <Button
                ref={closeButtonRef}
                type="button"
                variant="ghost"
                size="icon"
                className="text-stone-700 hover:bg-amber-100"
                aria-label="Tutup menu navigasi"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span aria-hidden="true" className="text-xl leading-none">
                  ×
                </span>
              </Button>
            </div>

            <nav
              aria-label="Mobile primary navigation"
              className="mt-8 flex flex-col gap-2"
            >
              {NAV_ITEMS.map((item) => (
                <MobileNavLink
                  key={item.href}
                  {...item}
                  active={isActivePath(pathname, item.href)}
                  onNavigate={() => setMobileMenuOpen(false)}
                />
              ))}
            </nav>

            <div className="mt-6 border-t border-amber-950/10 pt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
                Search
              </p>
              <SearchBar variant="page" />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
