"use client";

import { useEffect, useRef } from "react";

/**
 * Runs the hero wall's drift only when it costs nothing important: it starts once the page has
 * loaded and the browser is idle (the brand loader covers those first moments anyway), and it
 * pauses while the hero is scrolled out of view. Sets [data-live] / [data-paused] on its first
 * child; hero.module.css holds the columns still until [data-live] is set (JavaScript only).
 */
export function HeroWallMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = ref.current?.firstElementChild;
    if (!target) return;
    let idle: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const goLive = () => {
      const start = () => target.setAttribute("data-live", "");
      if ("requestIdleCallback" in window) idle = window.requestIdleCallback(start, { timeout: 2000 });
      else timer = setTimeout(start, 300);
    };
    if (document.readyState === "complete") goLive();
    else window.addEventListener("load", goLive, { once: true });

    const io =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => target.toggleAttribute("data-paused", !entry.isIntersecting))
        : null;
    io?.observe(target);

    return () => {
      window.removeEventListener("load", goLive);
      if (idle !== undefined) window.cancelIdleCallback(idle);
      clearTimeout(timer);
      io?.disconnect();
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
