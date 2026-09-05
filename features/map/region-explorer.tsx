'use client'

import dynamic from "next/dynamic";
import { useEffect, useId, useMemo, useState, type KeyboardEvent } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Region } from "@/types/domain";

import { RegionListView } from "./region-list-view";

export type MapViewMode = "map" | "list";

type RegionExplorerProps = {
  regions: Region[];
  title?: string;
  description?: string;
  className?: string;
  /** Initial mode. Defaults to list for progressive enhancement / a11y. */
  defaultMode?: MapViewMode;
};

const RegionMapCanvas = dynamic(
  () =>
    import("./region-map-canvas").then((mod) => mod.RegionMapCanvas),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        aria-live="polite"
        className="flex h-[min(70vh,560px)] w-full items-center justify-center rounded-2xl border border-dashed border-amber-950/15 bg-amber-50/50"
      >
        <p className="text-sm text-stone-600">Memuat peta interaktif…</p>
      </div>
    ),
  }
);

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return prefersReducedMotion;
}

export function RegionExplorer({
  regions,
  title = "Jelajahi Wilayah",
  description = "Pilih wilayah lewat peta interaktif atau daftar kartu. Mode daftar selalu tersedia untuk akses keyboard, mobile, dan pembaca layar.",
  className,
  defaultMode = "list",
}: RegionExplorerProps) {
  const baseId = useId();
  const mapPanelId = `${baseId}-map-panel`;
  const listPanelId = `${baseId}-list-panel`;
  const prefersReducedMotion = usePrefersReducedMotion();

  const [mode, setMode] = useState<MapViewMode>(defaultMode);
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>(
    null
  );
  const [mapEnabled, setMapEnabled] = useState(false);

  const selectedRegion = useMemo(
    () => regions.find((region) => region.id === selectedRegionId) ?? null,
    [regions, selectedRegionId]
  );

  useEffect(() => {
    if (mode === "map") {
      setMapEnabled(true);
    }
  }, [mode]);

  function selectMode(next: MapViewMode) {
    setMode(next);
  }

  function onTabListKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    selectMode(mode === "list" ? "map" : "list");
  }

  return (
    <section
      aria-labelledby={`${baseId}-heading`}
      className={cn("w-full", className)}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
            Peta wilayah
          </p>
          <h2
            id={`${baseId}-heading`}
            className="mt-2 text-2xl font-semibold tracking-tight text-stone-950 sm:text-3xl"
          >
            {title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base">
            {description}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Mode eksplorasi wilayah"
          onKeyDown={onTabListKeyDown}
          className="inline-flex rounded-full border border-amber-950/15 bg-amber-50/70 p-1"
        >
          <button
            type="button"
            role="tab"
            id={`${baseId}-tab-list`}
            aria-selected={mode === "list"}
            aria-controls={listPanelId}
            tabIndex={mode === "list" ? 0 : -1}
            onClick={() => selectMode("list")}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40",
              mode === "list"
                ? "bg-stone-950 text-stone-50"
                : "text-stone-700 hover:bg-amber-100"
            )}
          >
            Daftar
          </button>
          <button
            type="button"
            role="tab"
            id={`${baseId}-tab-map`}
            aria-selected={mode === "map"}
            aria-controls={mapPanelId}
            tabIndex={mode === "map" ? 0 : -1}
            onClick={() => selectMode("map")}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40",
              mode === "map"
                ? "bg-stone-950 text-stone-50"
                : "text-stone-700 hover:bg-amber-100"
            )}
          >
            Peta
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs text-stone-500">
        {mode === "list"
          ? "Mode daftar aktif — semua wilayah dapat dinavigasi dengan keyboard dan pembaca layar."
          : "Mode peta aktif — gunakan tab Daftar kapan saja sebagai jalur alternatif non-peta."}
      </p>

      <div className="mt-6">
        <div
          id={listPanelId}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-list`}
          hidden={mode !== "list"}
        >
          <RegionListView
            regions={regions}
            selectedRegionId={selectedRegionId}
            onSelectRegion={setSelectedRegionId}
          />
        </div>

        <div
          id={mapPanelId}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-map`}
          hidden={mode !== "map"}
        >
          <div className="space-y-4">
            {mapEnabled ? (
              <RegionMapCanvas
                regions={regions}
                selectedRegionId={selectedRegionId}
                onSelectRegion={setSelectedRegionId}
                preferReducedMotion={prefersReducedMotion}
              />
            ) : null}

            <div className="rounded-2xl border border-amber-950/8 bg-white p-4 sm:p-5">
              <p className="text-sm text-stone-600">
                Tip aksesibilitas: marker peta dilengkapi popup, tetapi jalur
                utama yang setara tetap tersedia di mode{" "}
                <button
                  type="button"
                  className="font-medium text-amber-800 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
                  onClick={() => selectMode("list")}
                >
                  Daftar
                </button>
                .
              </p>
            </div>
          </div>
        </div>
      </div>

      {selectedRegion && (
        <aside
          aria-live="polite"
          className="mt-6 rounded-2xl border border-amber-950/10 bg-[linear-gradient(180deg,#fffbf2,white)] p-5 sm:p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Wilayah dipilih
          </p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-stone-950">
            {selectedRegion.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            {selectedRegion.summary}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button asChild className="bg-stone-950 text-stone-50 hover:bg-stone-800">
              <Link href={`/regions/${selectedRegion.slug}`}>
                Jelajahi {selectedRegion.name}
              </Link>
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setSelectedRegionId(null)}
            >
              Hapus pilihan
            </Button>
          </div>
        </aside>
      )}
    </section>
  );
}
