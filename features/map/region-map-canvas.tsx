'use client'

import { useEffect, useMemo } from "react";
import Link from "next/link";
import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

import type { Region } from "@/types/domain";

type RegionMapCanvasProps = {
  regions: Region[];
  selectedRegionId: string | null;
  onSelectRegion: (regionId: string) => void;
  preferReducedMotion: boolean;
};

const INDONESIA_CENTER: [number, number] = [-2.5, 118];
const DEFAULT_ZOOM = 5;

function FitSelectedRegion({
  regions,
  selectedRegionId,
  preferReducedMotion,
}: {
  regions: Region[];
  selectedRegionId: string | null;
  preferReducedMotion: boolean;
}) {
  const map = useMap();

  useEffect(() => {
    if (!selectedRegionId) return;
    const selected = regions.find((region) => region.id === selectedRegionId);
    if (!selected?.coordinates) return;

    map.flyTo(
      [selected.coordinates.lat, selected.coordinates.lng],
      7,
      preferReducedMotion ? { animate: false, duration: 0 } : { duration: 0.75 }
    );
  }, [map, preferReducedMotion, regions, selectedRegionId]);

  return null;
}

export function RegionMapCanvas({
  regions,
  selectedRegionId,
  onSelectRegion,
  preferReducedMotion,
}: RegionMapCanvasProps) {
  const mappableRegions = useMemo(
    () => regions.filter((region) => Boolean(region.coordinates)),
    [regions]
  );

  return (
    <div className="relative h-[min(70vh,560px)] w-full overflow-hidden rounded-2xl border border-amber-950/10">
      <MapContainer
        center={INDONESIA_CENTER}
        zoom={DEFAULT_ZOOM}
        scrollWheelZoom={!preferReducedMotion}
        className="h-full w-full [&_.leaflet-control-attribution]:text-[10px]"
        aria-label="Peta interaktif wilayah Indonesia"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <FitSelectedRegion
          regions={mappableRegions}
          selectedRegionId={selectedRegionId}
          preferReducedMotion={preferReducedMotion}
        />

        {mappableRegions.map((region) => {
          const isSelected = selectedRegionId === region.id;
          const position: [number, number] = [
            region.coordinates!.lat,
            region.coordinates!.lng,
          ];

          return (
            <CircleMarker
              key={region.id}
              center={position}
              radius={isSelected ? 12 : 8}
              pathOptions={{
                color: isSelected ? "#92400e" : "#b45309",
                fillColor: isSelected ? "#f59e0b" : "#fbbf24",
                fillOpacity: 0.9,
                weight: isSelected ? 3 : 2,
              }}
              eventHandlers={{
                click: () => onSelectRegion(region.id),
              }}
            >
              <Popup>
                <div className="min-w-[160px] space-y-2 p-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-amber-800">
                    {region.island}
                  </p>
                  <p className="text-sm font-semibold text-stone-950">
                    {region.name}
                  </p>
                  <p className="text-xs leading-relaxed text-stone-600">
                    {region.summary}
                  </p>
                  <Link
                    href={`/regions/${region.slug}`}
                    className="inline-flex rounded-sm text-xs font-medium text-amber-800 underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700/40"
                  >
                    Buka halaman wilayah
                  </Link>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}
