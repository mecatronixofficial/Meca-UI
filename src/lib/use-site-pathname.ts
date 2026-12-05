"use client";

import { usePathname } from "next/navigation";

/**
 * The current path, as the browser sees it. When Vercel regenerates the home page in the
 * background (ISR), Next.js can report the route as "/index" on the server while the browser
 * is on "/". Anything rendered from the path (the active nav link, for one) would then differ
 * between the server HTML and the first client render, a hydration error that makes React
 * throw the server HTML away and render the whole page again. Normalising keeps them equal.
 */
export function useSitePathname(): string {
  const pathname = usePathname() ?? "/";
  return pathname === "/index" ? "/" : pathname;
}
