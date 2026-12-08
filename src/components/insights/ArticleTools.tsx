"use client";

import { useEffect, useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { SocialIcon } from "../ui/SocialIcon";
import { cn } from "../../lib/cn";

/**
 * "On this page" list of the article's section headings. The section being read (the last
 * heading above the top third of the screen) is highlighted; checked at most once a frame.
 */
export function TableOfContents({ items }: { items: { id: string; text: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const headings = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    if (!headings.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.33;
      let current = headings[0];
      for (const h of headings) if (h.getBoundingClientRect().top <= line) current = h;
      setActive(current.id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <ol className="relative space-y-0.5 border-l border-line">
      {items.map((item, i) => {
        const on = item.id === active;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={on ? "location" : undefined}
              className={cn(
                "-ml-px flex gap-3 border-l-2 py-2 pl-4 text-[14px] leading-snug transition-colors duration-300",
                on ? "border-accent font-medium text-ink" : "border-transparent text-muted-ink hover:border-line-strong hover:text-ink",
              )}
            >
              <span className={cn("font-mono text-[11px] leading-[1.6]", on ? "text-accent-ink" : "text-muted")}>{String(i + 1).padStart(2, "0")}</span>
              {item.text}
            </a>
          </li>
        );
      })}
    </ol>
  );
}

/** Share to LinkedIn, X, WhatsApp and Facebook, plus copy link (or the phone's share sheet). */
export function ShareButtons({ url, title, className }: { url: string; title: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  useEffect(() => setCanShare(typeof navigator.share === "function" && window.matchMedia("(pointer: coarse)").matches), []);

  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, icon: <SocialIcon name="linkedin" className="size-4" /> },
    { label: "X", href: `https://x.com/intent/post?url=${u}&text=${t}`, icon: <SocialIcon name="twitter" className="size-[15px]" /> },
    { label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, icon: <WhatsAppIcon /> },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, icon: <SocialIcon name="facebook" className="size-4" /> },
  ];

  async function shareOrCopy() {
    if (canShare) {
      await navigator.share({ title, url }).catch(() => undefined);
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link", url);
    }
  }

  const button =
    "flex size-10 items-center justify-center rounded-full border border-line-strong bg-white text-surface transition-[background-color,border-color,color] duration-300 hover:border-accent hover:bg-accent hover:text-white";

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${l.label}`} className={button}>
          {l.icon}
        </a>
      ))}
      <button type="button" onClick={shareOrCopy} aria-label={canShare ? "Share" : "Copy link"} className={cn(button, copied && "border-accent bg-accent text-white")}>
        {copied ? <Check aria-hidden className="size-4" /> : canShare ? <Share2 aria-hidden className="size-4" /> : <Link2 aria-hidden className="size-4" />}
      </button>
      <span aria-live="polite" className="sr-only">{copied ? "Link copied" : ""}</span>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-4" fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.35-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.37 9.37 0 0 1 6.67 2.77 9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43zm8.03-17.46A11.28 11.28 0 0 0 12.05.72C5.8.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.65l6.05-1.59a11.32 11.32 0 0 0 5.4 1.38h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02z" />
    </svg>
  );
}
