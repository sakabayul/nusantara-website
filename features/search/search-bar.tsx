'use client'

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useTransition,
  type FormEvent,
  type KeyboardEvent,
} from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getTypeLabel, type SearchSuggestion } from "@/lib/search/labels";

type SearchBarProps = {
  initialQuery?: string;
  variant?: "header" | "page";
  autoFocus?: boolean;
  className?: string;
};

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={cn("size-4", className)}
    >
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" strokeLinecap="round" />
    </svg>
  );
}

export function SearchBar({
  initialQuery = "",
  variant = "page",
  autoFocus = false,
  className,
}: SearchBarProps) {
  const router = useRouter();
  const listboxId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState(initialQuery);
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      setOpen(false);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(
          `/api/search?mode=suggest&q=${encodeURIComponent(query.trim())}`,
          { signal: controller.signal }
        );
        if (!response.ok) return;
        const data = (await response.json()) as { results: SearchSuggestion[] };
        setSuggestions(data.results ?? []);
        setOpen(true);
        setActiveIndex(-1);
      } catch (error) {
        if ((error as Error).name !== "AbortError") {
          setSuggestions([]);
        }
      }
    }, 180);

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query]);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  const navigateToSearch = useCallback(
    (value: string) => {
      const next = value.trim();
      setOpen(false);
      startTransition(() => {
        router.push(next ? `/search?q=${encodeURIComponent(next)}` : "/search");
      });
    },
    [router]
  );

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (activeIndex >= 0 && suggestions[activeIndex]) {
      router.push(suggestions[activeIndex].href);
      setOpen(false);
      return;
    }
    navigateToSearch(query);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!open || suggestions.length === 0) {
      if (event.key === "Escape") setOpen(false);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) =>
        index <= 0 ? suggestions.length - 1 : index - 1
      );
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  }

  const isHeader = variant === "header";

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <form onSubmit={onSubmit} role="search" className="w-full">
        <label htmlFor={`${listboxId}-input`} className="sr-only">
          Cari konten Nusantara
        </label>
        <div
          className={cn(
            "flex items-center gap-2 rounded-full border border-amber-950/15 bg-white shadow-sm transition-shadow focus-within:ring-2 focus-within:ring-amber-700/30",
            isHeader ? "h-10 px-3" : "h-12 px-4"
          )}
        >
          <SearchIcon className="shrink-0 text-stone-500" />
          <input
            ref={inputRef}
            id={`${listboxId}-input`}
            type="search"
            name="q"
            value={query}
            autoFocus={autoFocus}
            autoComplete="off"
            aria-autocomplete="list"
            aria-controls={listboxId}
            aria-expanded={open && suggestions.length > 0}
            aria-activedescendant={
              activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined
            }
            placeholder={
              isHeader
                ? "Cari wilayah, budaya, kuliner..."
                : "Cari judul, alias, kategori, atau wilayah"
            }
            className="min-w-0 flex-1 bg-transparent text-sm text-stone-900 outline-none placeholder:text-stone-400"
            onChange={(event) => setQuery(event.target.value)}
            onFocus={() => {
              if (suggestions.length > 0) setOpen(true);
            }}
            onKeyDown={onKeyDown}
          />
          {!isHeader && (
            <Button
              type="submit"
              size="sm"
              className="bg-stone-950 text-stone-50 hover:bg-stone-800"
              disabled={isPending}
            >
              Cari
            </Button>
          )}
        </div>
      </form>

      {open && suggestions.length > 0 && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label="Saran pencarian"
          className="absolute z-50 mt-2 max-h-80 w-full overflow-auto rounded-2xl border border-amber-950/10 bg-white p-2 shadow-lg"
        >
          {suggestions.map((suggestion, index) => (
            <li
              key={`${suggestion.type}-${suggestion.id}`}
              id={`${listboxId}-option-${index}`}
              role="option"
              aria-selected={activeIndex === index}
            >
              <Link
                href={suggestion.href}
                className={cn(
                  "flex flex-col gap-1 rounded-xl px-3 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40",
                  activeIndex === index
                    ? "bg-amber-50"
                    : "hover:bg-amber-50/80"
                )}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setOpen(false)}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-medium text-stone-950">
                    {suggestion.title}
                  </span>
                  <span className="shrink-0 rounded-full bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-600">
                    {getTypeLabel(suggestion.type)}
                  </span>
                </div>
                <p className="line-clamp-1 text-xs text-stone-500">
                  {suggestion.regionName
                    ? `${suggestion.regionName} · ${suggestion.matchLabel}`
                    : suggestion.matchLabel}
                </p>
              </Link>
            </li>
          ))}
          <li className="border-t border-amber-950/8 px-3 py-2">
            <button
              type="button"
              className="w-full rounded-lg px-1 py-1.5 text-left text-sm font-medium text-amber-800 hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
              onClick={() => navigateToSearch(query)}
            >
              Lihat semua hasil untuk “{query.trim()}”
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}
