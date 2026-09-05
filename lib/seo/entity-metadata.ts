import type { Metadata } from "next";

import type { Media } from "@/types/domain";
import { SITE_NAME, absoluteUrl } from "@/lib/seo/site";

export function buildEntityMetadata({
  title,
  description,
  path,
  image,
  type = "article",
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  image?: Media;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const canonical = absoluteUrl(path);
  const pageTitle = `${title} — ${SITE_NAME}`;
  const ogImage = image
    ? [
        {
          url: absoluteUrl(image.url),
          alt: image.alt,
        },
      ]
    : undefined;

  return {
    title: pageTitle,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type,
      siteName: SITE_NAME,
      title: pageTitle,
      description,
      url: canonical,
      images: ogImage,
      locale: "id_ID",
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: pageTitle,
      description,
      images: ogImage?.map((img) => img.url),
    },
  };
}
