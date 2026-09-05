export const SITE_NAME = "Nusantara";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nusantara.example";

export function absoluteUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}
