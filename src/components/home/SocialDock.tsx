"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { GripHorizontal } from "lucide-react";
import { cn } from "../../lib/cn";
import { SocialIcon, type SocialIconName } from "../ui/SocialIcon";

export type SocialDockLink = { key: SocialIconName; label: string; href: string };

/** Which edge the rail sits on, and how far down the screen (0–1). Saved per browser. */
type Dock = { side: "left" | "right"; y: number };
const DOCK_KEY = "meca-social-rail";
const DEFAULT_DOCK: Dock = { side: "right", y: 0.5 };
/** Pointer travel (px) before a press counts as a drag. */
const DRAG_THRESHOLD = 6;
const clampY = (y: number) => Math.min(0.8, Math.max(0.2, y));

/**
 * Vertical strip of social links on the edge of the screen. Like the banner tab, it can be
 * dragged by its grip up and down or across to the other side (it snaps to the nearest edge and
 * is remembered); with the grip focused, arrow keys do the same.
 */
export function SocialDock({ links }: { links: SocialDockLink[] }) {
  const [dock, setDock] = useState<Dock>(DEFAULT_DOCK);
  const [dragAt, setDragAt] = useState<{ x: number; y: number } | null>(null);
  const press = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  // Restore the saved position after hydration, so the server and first client render match
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(DOCK_KEY) ?? "null") as Dock | null;
      if (saved && (saved.side === "left" || saved.side === "right") && typeof saved.y === "number") {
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

  const onPointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    press.current = { x: e.clientX, y: e.clientY, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const p = press.current;
    if (!p) return;
    if (!p.moved && Math.hypot(e.clientX - p.x, e.clientY - p.y) < DRAG_THRESHOLD) return;
    p.moved = true;
    setDragAt({ x: e.clientX, y: e.clientY });
  };
  const onPointerUp = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const p = press.current;
    press.current = null;
    if (!p?.moved) return;
    setDragAt(null);
    saveDock({
      side: e.clientX < window.innerWidth / 2 ? "left" : "right",
      y: clampY(e.clientY / window.innerHeight),
    });
  };
  const onPointerCancel = () => {
    press.current = null;
    setDragAt(null);
  };
  const onKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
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

  return (
    <nav
      aria-label="Social media"
      style={
        dragging
          ? { left: dragAt.x, top: dragAt.y, right: "auto", translate: "-50% -12px" }
          : { top: `${dock.y * 100}%` }
      }
      className={cn(
        "fixed z-40 flex flex-col items-center gap-1 border-line bg-white/90 p-1.5 shadow-lift backdrop-blur-md sm:p-2",
        dragging
          ? "rounded-2xl border opacity-95 shadow-window"
          : cn(
              "-translate-y-1/2 transition-[top] duration-500 ease-[var(--ease-out-expo)]",
              right ? "right-0 rounded-l-2xl border border-r-0" : "left-0 rounded-r-2xl border border-l-0",
            ),
      )}
    >
      <button
        type="button"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onKeyDown={onKeyDown}
        aria-label="Move social links (drag, or use the arrow keys)"
        title="Drag to move"
        className={cn(
          "flex h-5 w-9 touch-none select-none items-center justify-center rounded-full text-ink/40 transition-colors hover:bg-ink/5 hover:text-ink/70 sm:w-10",
          dragging ? "cursor-grabbing" : "cursor-grab",
        )}
      >
        <GripHorizontal aria-hidden className="size-4" />
      </button>
      <ul className="flex flex-col gap-1.5 sm:gap-2">
        {links.map((s) => (
          <li key={s.key}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.key === "whatsapp" ? "Chat with Mecatronix on WhatsApp" : `Mecatronix on ${s.label}`}
              title={s.label}
              draggable={false}
              className={cn(
                "flex size-9 items-center justify-center rounded-full transition-[background-color,color,box-shadow,translate] duration-300 hover:text-white focus-visible:text-white sm:size-10",
                right ? "hover:-translate-x-0.5" : "hover:translate-x-0.5",
                s.key === "whatsapp"
                  ? "text-[#1da851] hover:bg-[#25d366] hover:shadow-lg focus-visible:bg-[#25d366]"
                  : "text-ink/70 hover:bg-accent hover:shadow-glow focus-visible:bg-accent",
              )}
            >
              <SocialIcon name={s.key} className="size-4" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
