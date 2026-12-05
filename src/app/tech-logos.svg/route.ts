import { brandLogoSprite } from "../../components/ui/brand-logos";

// Built once at build time and served as a static file
export const dynamic = "force-static";

/**
 * All technology logos as one SVG sprite. TechLogo references a symbol from it
 * (`<use href="/tech-logos.svg?v=…#react">`) instead of repeating every path in each
 * page's HTML. The `v` query changes with the logos, so browsers can keep it for a day.
 */
export function GET() {
  return new Response(brandLogoSprite(), {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
