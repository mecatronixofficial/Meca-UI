"use client";

import { useSitePathname } from "../../lib/use-site-pathname";

/** Renders its children on every page except the given paths (exact match). */
export function HideOn({ paths, children }: { paths: string[]; children: React.ReactNode }) {
  const pathname = useSitePathname();
  return paths.includes(pathname) ? null : children;
}

/** Renders its children only on the given paths (exact match). */
export function ShowOn({ paths, children }: { paths: string[]; children: React.ReactNode }) {
  const pathname = useSitePathname();
  return paths.includes(pathname) ? children : null;
}
