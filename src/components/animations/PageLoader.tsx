"use client";

import { useEffect, useState } from "react";
import BrandLoader from "./BrandLoader";

/** How long after the CSS exit (page-loader.module.css: 950ms hold + 400ms fade) the node is removed. */
const REMOVE_AFTER_MS = 1600;

/**
 * The initial brand reveal. It plays its intro and fades out on a fixed CSS timeline from the
 * first paint, so it never waits for images, scripts or hydration (the server-rendered page is
 * already there underneath). Once it has faded, React removes it.
 */
export default function PageLoader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), REMOVE_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);

  if (done) return null;
  return <BrandLoader initial />;
}
