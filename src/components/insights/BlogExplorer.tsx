"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { ArticleSummary } from "../../data/insights";
import { cn } from "../../lib/cn";
import { ArticleCard } from "./ArticleCard";

const ALL = "All";

/**
 * Topic chips and a search box over the article grid. Filtering happens in the browser on the
 * summaries already in the page (no bodies), so the page itself stays static and cacheable.
 * The chosen topic is kept in ?topic= so a filtered view can be shared.
 */
export function BlogExplorer({ articles, leadSlug }: { articles: ArticleSummary[]; /** Shown above as the featured story: left out of the unfiltered grid */ leadSlug?: string }) {
  const searchId = useId();
  const [topic, setTopic] = useState(ALL);
  const [query, setQuery] = useState("");

  const topics = useMemo(() => {
    const counts = new Map<string, number>();
    for (const a of articles) counts.set(a.category, (counts.get(a.category) ?? 0) + 1);
    return [[ALL, articles.length] as const, ...[...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))];
  }, [articles]);

  // Read a shared ?topic= after hydration, so the server and first client render match
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("topic");
    if (wanted && articles.some((a) => a.category === wanted)) setTopic(wanted);
  }, [articles]);

  function choose(next: string) {
    setTopic(next);
    const url = new URL(window.location.href);
    if (next === ALL) url.searchParams.delete("topic");
    else url.searchParams.set("topic", next);
    window.history.replaceState(window.history.state, "", url);
  }

  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const unfiltered = topic === ALL && !words.length;
  const shown = articles.filter(
    (a) =>
      !(unfiltered && a.slug === leadSlug) &&
      (topic === ALL || a.category === topic) &&
      words.every((w) => `${a.title} ${a.description} ${a.category}`.toLowerCase().includes(w)),
  );

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        {topics.length > 2 && (
          <div role="group" aria-label="Filter by topic" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
            {topics.map(([name, count]) => {
              const active = topic === name;
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={active}
                  onClick={() => choose(name)}
                  className={cn(
                    "inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[14px] font-medium transition-[background-color,border-color,color] duration-300",
                    active ? "border-ink bg-ink text-white" : "border-line-strong bg-white text-surface hover:border-accent hover:text-accent-ink",
                  )}
                >
                  {name}
                  <span className={cn("font-mono text-[11px]", active ? "text-white/60" : "text-muted")}>{count}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="relative w-full lg:max-w-xs">
          <label htmlFor={searchId} className="sr-only">Search articles</label>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles"
            className="h-11 w-full rounded-full border border-line-strong bg-white pl-11 pr-10 text-[15px] text-ink placeholder:text-muted focus:border-accent focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-paper hover:text-ink"
            >
              <X aria-hidden className="size-4" />
            </button>
          )}
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {shown.length} {shown.length === 1 ? "article" : "articles"} shown
      </p>

      {shown.length > 0 ? (
        <div key={`${topic}|${query}`} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((a, i) => (
            <div key={a.slug} className="motion-safe:animate-rise" style={{ animationDelay: `${Math.min(i, 5) * 50}ms` }}>
              <ArticleCard article={a} headingLevel="h3" />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-panel border border-dashed border-line-strong bg-paper px-6 py-16 text-center">
          <p className="font-display text-[1.25rem] font-semibold text-ink">No articles match that yet.</p>
          <p className="mt-2 text-muted-ink">Try another topic or a different search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              choose(ALL);
            }}
            className="mt-6 inline-flex h-10 items-center rounded-full border border-line-strong bg-white px-5 text-[14px] font-medium text-ink hover:border-accent hover:text-accent-ink"
          >
            Show all articles
          </button>
        </div>
      )}
    </div>
  );
}
