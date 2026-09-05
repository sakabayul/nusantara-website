'use client'

import Image from "next/image";
import { useState } from "react";

import type { Media } from "@/types/domain";
import { cn } from "@/lib/utils";

function resolveAlt(media: Media) {
  const alt = media.alt?.trim();
  if (alt) return alt;
  if (media.caption?.trim()) return media.caption.trim();
  return "Gambar konten Nusantara";
}

export function EntityImage({
  media,
  className,
  priority = false,
}: {
  media: Media;
  className?: string;
  priority?: boolean;
}) {
  const [broken, setBroken] = useState(false);
  const alt = resolveAlt(media);

  if (broken) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex items-center justify-center bg-stone-200 text-center text-sm text-stone-500",
          className
        )}
      >
        <span className="px-4">Gambar tidak dapat dimuat</span>
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden bg-stone-200", className)}>
      <Image
        src={media.url}
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        onError={() => setBroken(true)}
      />
    </div>
  );
}
