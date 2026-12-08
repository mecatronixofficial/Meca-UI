/**
 * Remote hosts whose images go through the Next.js Image Optimization API (resized per device
 * and served as AVIF/WebP). Admin uploads live in this R2 bucket; every host listed here must
 * also be in `images.remotePatterns` in next.config.ts, which imports this list.
 */
export const OPTIMIZED_IMAGE_HOSTS = ["pub-8f6b3e89d44e4c9fb68762bf64a93084.r2.dev"] as const;

/**
 * Admin content may point at this site's own files by absolute URL (e.g. seeded blog images,
 * "https://www.mecatronix.one/assets/…") so the admin panel can show them. Served as a local path
 * they come straight from public/ and need no remote-host config.
 */
export function siteRelative(src: string): string;
export function siteRelative(src: string | undefined): string | undefined;
export function siteRelative(src: string | undefined) {
  return src?.replace(/^https?:\/\/(www\.)?mecatronix\.one(?=\/)/i, "");
}

/**
 * True when `src` must be served as-is (`<Image unoptimized>`): remote images from hosts the
 * optimizer isn't allowed to fetch. Local files ("/assets/…") and the admin upload bucket are
 * optimized; Next.js already skips SVGs on its own.
 */
export function skipImageOptimization(src: string | undefined | null): boolean {
  if (!src || (src.startsWith("/") && !src.startsWith("//"))) return false;
  try {
    const url = new URL(src);
    return !(url.protocol === "https:" && (OPTIMIZED_IMAGE_HOSTS as readonly string[]).includes(url.hostname));
  } catch {
    return true;
  }
}
