"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { Check, ChevronLeft, ChevronRight, Megaphone, X } from "lucide-react";
import { skipImageOptimization } from "../../lib/image";
import type { SiteBanner } from "../../lib/content";
import { cn } from "../../lib/cn";
import { Button } from "../ui/Button";
import styles from "./banner.module.css";

/** How long each banner stays before the panel moves to the next one. */
const ROTATE_MS = 7000;

const pad = (n: number) => String(n).padStart(2, "0");

/** Where the edge tab is docked: which side, and how far down the screen (0–1). Saved per browser. */
type Dock = { side: "left" | "right"; y: number };
const DOCK_KEY = "meca-banner-tab";
const DEFAULT_DOCK: Dock = { side: "left", y: 0.5 };
/** Pointer travel (px) before a press counts as a drag rather than a click. */
const DRAG_THRESHOLD = 6;
const clampY = (y: number) => Math.min(0.88, Math.max(0.14, y));

/**
 * Home page banners, tucked away: a small tab on the edge of the screen opens a panel with
 * the banners from the admin panel. The tab can be dragged up and down, or across to the other
 * side (it snaps to the nearest edge and is remembered); with the tab focused, arrow keys do the same. Visitors can step through them (arrows, the bars, arrow keys;
 * it also advances on its own and pauses on hover) and close it again with ×, Esc or a click outside.
 * Banner images load only once the panel is first opened.
 */
export function BannerDrawer({ banners }: { banners: SiteBanner[] }) {
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const tabRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = banners.length;
  const multi = count > 1;
  const go = useCallback((i: number) => setIndex((i + count) % count), [count]);

  const [dock, setDock] = useState<Dock>(DEFAULT_DOCK);
  /** Live pointer position while the tab is being dragged */
  const [dragAt, setDragAt] = useState<{ x: number; y: number } | null>(null);
  const press = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  // Restore the saved position after hydration, so the server and first client render match
  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(DOCK_KEY) ?? "null",
      ) as Dock | null;
      if (
        saved &&
        (saved.side === "left" || saved.side === "right") &&
        typeof saved.y === "number"
      ) {
        setDock({ side: saved.side, y: clampY(saved.y) });
      }
    } catch {
      /* private mode or bad data: keep the default */
    }
  }, []);

  const saveDock = (next: Dock) => {
    setDock(next);
    try {
      localStorage.setItem(DOCK_KEY, JSON.stringify(next));
    } catch {
      /* not saved; still moves for this visit */
    }
  };

  const onTabPointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    press.current = { x: e.clientX, y: e.clientY, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onTabPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const p = press.current;
    if (!p) return;
    if (
      !p.moved &&
      Math.hypot(e.clientX - p.x, e.clientY - p.y) < DRAG_THRESHOLD
    )
      return;
    p.moved = true;
    setDragAt({ x: e.clientX, y: e.clientY });
  };
  const onTabPointerUp = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const p = press.current;
    press.current = null;
    if (!p?.moved) return;
    suppressClick.current = true; // the click that follows this release is not an "open"
    setDragAt(null);
    saveDock({
      side: e.clientX < window.innerWidth / 2 ? "left" : "right",
      y: clampY(e.clientY / window.innerHeight),
    });
  };
  const onTabPointerCancel = () => {
    press.current = null;
    setDragAt(null);
  };
  const onTabClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    show();
  };
  const onTabKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    const moves: Record<string, () => Dock> = {
      ArrowUp: () => ({ ...dock, y: clampY(dock.y - 0.06) }),
      ArrowDown: () => ({ ...dock, y: clampY(dock.y + 0.06) }),
      ArrowLeft: () => ({ ...dock, side: "left" }),
      ArrowRight: () => ({ ...dock, side: "right" }),
    };
    const move = moves[e.key];
    if (!move) return;
    e.preventDefault();
    saveDock(move());
  };

  const right = dock.side === "right";
  const dragging = dragAt !== null;

  const show = () => {
    setOpened(true);
    setOpen(true);
  };
  const hide = useCallback(() => {
    setOpen(false);
    tabRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") hide();
      else if (multi && e.key === "ArrowRight") go(index + 1);
      else if (multi && e.key === "ArrowLeft") go(index - 1);
    };
    // Keep the page behind still while the panel is open
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = previous;
    };
  }, [open, hide, go, index, multi]);

  const current = banners[index];

  return (
    <>
      {/* Edge tab: click to open, drag to move */}
      <button
        ref={tabRef}
        type="button"
        onClick={onTabClick}
        onPointerDown={onTabPointerDown}
        onPointerMove={onTabPointerMove}
        onPointerUp={onTabPointerUp}
        onPointerCancel={onTabPointerCancel}
        onKeyDown={onTabKeyDown}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="banner-drawer"
        aria-label={`Open highlights (${count})`}
        aria-describedby="banner-tab-hint"
        title="Click to open · drag to move"
        style={
          dragging
            ? {
                left: dragAt.x,
                top: dragAt.y,
                right: "auto",
                translate: "-50% -50%",
              }
            : { top: `${dock.y * 100}%` }
        }
        className={cn(
          "group fixed z-[46] flex touch-none select-none flex-col items-center gap-2.5 bg-ink py-3 text-white shadow-lift sm:py-4",
          dragging
            ? "cursor-grabbing rounded-2xl px-2 opacity-95 shadow-window"
            : cn(
                "-translate-y-1/2 cursor-grab transition-[translate,opacity,padding,top] duration-500 ease-[var(--ease-out-expo)]",
                right
                  ? "right-0 rounded-l-2xl pl-2 pr-1.5 hover:pr-3 sm:pl-2.5"
                  : "left-0 rounded-r-2xl pl-1.5 pr-2 hover:pl-3 sm:pr-2.5",
              ),
          open &&
            !dragging &&
            (right
              ? "pointer-events-none translate-x-full opacity-0"
              : "pointer-events-none -translate-x-full opacity-0"),
        )}
      >
        <span className="relative grid size-8 place-items-center rounded-xl bg-accent sm:size-9">
          <Megaphone aria-hidden className="size-4" />
          <span
            aria-hidden
            className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-white font-mono text-[9.5px] font-semibold text-accent-ink ring-2 ring-ink"
          >
            {count}
          </span>
        </span>
        <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] [writing-mode:vertical-rl] rotate-180 sm:text-[11px]">
          {banners[0].tag || "Highlights"}
        </span>
        {right ? (
          <ChevronLeft
            aria-hidden
            className="size-4 text-white/60 transition-transform group-hover:-translate-x-0.5"
          />
        ) : (
          <ChevronRight
            aria-hidden
            className="size-4 text-white/60 transition-transform group-hover:translate-x-0.5"
          />
        )}
      </button>
      <span id="banner-tab-hint" className="sr-only">
        Use the arrow keys to move this tab.
      </span>

      {/* Backdrop */}
      <div
        aria-hidden
        onClick={hide}
        className={cn(
          "fixed inset-0 z-[70] bg-ink/45 backdrop-blur-[2px] transition-opacity duration-500",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* Panel: a full-screen slider (inset slightly on larger screens) */}
      <div
        id="banner-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Highlights from Mecatronix"
        aria-hidden={!open}
        inert={!open}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        style={{ "--banner-duration": `${ROTATE_MS}ms` } as CSSProperties}
        className={cn(
          "fixed inset-0 z-[71] flex flex-col overflow-hidden bg-ink text-left text-white shadow-window transition-[translate,visibility] duration-700 ease-[var(--ease-out-expo)] sm:inset-3 sm:rounded-panel lg:inset-4",
          // Slides in from the side the tab is docked on
          open
            ? "visible translate-x-0"
            : right
              ? "invisible translate-x-[calc(100%+40px)]"
              : "invisible -translate-x-[calc(100%+40px)]",
          paused && styles.paused,
        )}
      >
        {/* Images, full bleed */}
        <div aria-hidden className="absolute inset-0 bg-surface">
          {opened &&
            banners.map((b, i) => (
              <div
                key={b.id}
                className={cn(
                  "absolute inset-0 transition-opacity duration-1000",
                  i === index ? "opacity-100" : "opacity-0",
                )}
              >
                <Image
                  src={b.img}
                  alt=""
                  fill
                  unoptimized={skipImageOptimization(b.img)}
                  sizes="100vw"
                  className={cn(
                    "object-cover transition-transform duration-[8000ms] ease-out motion-reduce:transition-none",
                    i === index ? "scale-100" : "scale-110",
                  )}
                />
              </div>
            ))}
          {/* Keeps the text readable: from the bottom on phones, from the left on wide screens */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/75 to-ink/20 lg:bg-gradient-to-r lg:from-ink/95 lg:via-ink/60 lg:to-ink/5" />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/60 to-transparent" />
        </div>

        {/* Top bar */}
        <div className="relative flex shrink-0 items-center justify-between gap-4 p-4 sm:p-6 lg:px-12 lg:pt-8">
          <span className="flex items-center gap-3">
            <span className="rounded-full border border-white/15 bg-ink/55 px-3 py-1.5 font-mono text-[11px] tracking-wider text-white/85 backdrop-blur-md">
              {multi ? `${pad(index + 1)} / ${pad(count)}` : "Highlight"}
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-white/55 sm:inline">
              Mecatronix highlights
            </span>
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={hide}
            aria-label="Close banners"
            className="grid size-11 place-items-center rounded-full border border-white/20 bg-ink/55 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-ink"
          >
            <X aria-hidden className="size-5" />
          </button>
        </div>

        {/* Details: every banner shares one grid cell, so the height doesn't jump between them */}
        <div className="relative flex min-h-0 flex-1 flex-col justify-end overflow-y-auto overscroll-contain px-6 pb-6 sm:px-10 lg:justify-center lg:px-12 xl:px-20">
          <div
            className="grid max-w-2xl"
            aria-live={multi && !paused ? "off" : "polite"}
          >
            {banners.map((b, i) => (
              <Details key={b.id} banner={b} active={i === index} />
            ))}
          </div>
        </div>

        {/* Footer, bottom right: one dot per banner (the current one fills as the timer runs), then the arrows */}
        {multi && (
          <div className="relative flex shrink-0 items-center justify-end gap-5 px-6 pb-6 pt-2 sm:px-10 sm:pb-8 lg:px-12 xl:px-20">
            <div className="flex items-center gap-2">
              {banners.map((b, i) => {
                const active = i === index;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Show banner ${i + 1}: ${b.title}`}
                    aria-current={active}
                    className={cn(
                      "relative h-2 overflow-hidden rounded-full transition-[width,background-color] duration-500 ease-[var(--ease-out-expo)]",
                      active
                        ? "w-10 bg-white/25"
                        : "w-2 bg-white/40 hover:bg-white/70",
                    )}
                  >
                    {active && open && (
                      <span
                        key={index}
                        className={cn(
                          "absolute inset-0 bg-accent",
                          styles.progress,
                        )}
                        onAnimationEnd={() => go(index + 1)}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="flex gap-2">
              <Arrow label="Previous banner" onClick={() => go(index - 1)}>
                <ChevronLeft aria-hidden className="size-5" />
              </Arrow>
              <Arrow label="Next banner" onClick={() => go(index + 1)}>
                <ChevronRight aria-hidden className="size-5" />
              </Arrow>
            </div>
          </div>
        )}
        <span className="sr-only" aria-live="polite">
          {open && multi
            ? `Banner ${index + 1} of ${count}: ${current.title}`
            : ""}
        </span>
      </div>
    </>
  );
}

function Arrow({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-11 place-items-center rounded-full border border-white/25 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink"
    >
      {children}
    </button>
  );
}

/** One banner's text. Inactive ones stay in the layout (stable height) but are hidden. */
function Details({ banner, active }: { banner: SiteBanner; active: boolean }) {
  return (
    <div
      aria-hidden={!active}
      className={cn(
        "flex flex-col [grid-area:1/1]",
        active ? styles.enter : "invisible",
      )}
    >
      <p>
        <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white">
          {banner.tag || "Highlight"}
        </span>
      </p>
      <h2 className="mt-4 font-display text-[clamp(2rem,1.2rem+3.2vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-balance">
        {banner.title}
      </h2>
      {banner.description && (
        <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-white/75 sm:text-[17px]">
          {banner.description}
        </p>
      )}
      {banner.highlights.length > 0 && (
        <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {banner.highlights.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 text-[14.5px] leading-snug text-white/85"
            >
              <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-accent/20 text-accent">
                <Check aria-hidden className="size-3" strokeWidth={3} />
              </span>
              {point}
            </li>
          ))}
        </ul>
      )}
      <div className="pt-8">
        {banner.cta ? (
          <Button
            href={banner.cta.href}
            external={banner.cta.external}
            arrow={banner.cta.external ? "external" : true}
            size="lg"
            className="w-full sm:w-auto"
          >
            {banner.cta.label}
          </Button>
        ) : (
          <Button href="/contact" arrow size="lg" className="w-full sm:w-auto">
            Start a project
          </Button>
        )}
      </div>
    </div>
  );
}
