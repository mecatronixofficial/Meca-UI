import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { skipImageOptimization } from "../../lib/image";
import { formatDate, type ArticleSummary } from "../../data/insights";
import { cn } from "../../lib/cn";

type Variant = "default" | "featured" | "row";

/**
 * Article preview. `featured` is the wide lead story, `default` a grid card,
 * `row` a compact horizontal item for short lists. The whole card is one link target.
 */
export function ArticleCard({
  article,
  variant = "default",
  headingLevel = "h3",
  preload,
}: {
  article: ArticleSummary;
  variant?: Variant;
  headingLevel?: "h2" | "h3";
  /** Load the cover eagerly at high priority (the page's largest image) */
  preload?: boolean;
}) {
  const Heading = headingLevel;
  const featured = variant === "featured";
  const row = variant === "row";
  const href = `/blogs/${article.slug}`;

  return (
    <article
      className={cn(
        "hover-card spotlight group relative h-full overflow-hidden border border-line bg-white",
        featured ? "grid rounded-panel lg:grid-cols-12" : row ? "flex gap-5 rounded-card p-3 pr-5" : "flex flex-col rounded-panel",
      )}
    >
      <Cover
        article={article}
        preload={preload}
        className={cn(
          featured ? "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[440px]" : row ? "aspect-square w-28 shrink-0 rounded-[0.9rem] sm:w-36" : "aspect-[16/10]",
        )}
        sizes={featured ? "(min-width: 1024px) 760px, 100vw" : row ? "144px" : "(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"}
        pill={!row}
      />

      <div className={cn("flex flex-1 flex-col", featured ? "p-7 sm:p-10 lg:col-span-5 lg:justify-center lg:p-12" : row ? "justify-center py-1" : "p-6 sm:p-7")}>
        {featured && (
          <p className="text-label mb-6 inline-flex items-center gap-2 text-accent-ink">
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inset-0 rounded-full bg-accent motion-safe:animate-ping" />
              <span className="relative size-2 rounded-full bg-accent" />
            </span>
            Featured story
          </p>
        )}

        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11.5px] uppercase tracking-[0.12em] text-muted">
          {row && <span className="text-accent-ink">{article.category}</span>}
          {row && <span aria-hidden>·</span>}
          <time dateTime={article.published}>{formatDate(article.published)}</time>
          <span aria-hidden>·</span>
          <span>{article.minutes} min read</span>
        </p>

        <Heading
          className={cn(
            "mt-3 font-display font-semibold text-ink [text-wrap:balance]",
            featured ? "text-[clamp(1.6rem,1.1rem+1.6vw,2.5rem)] leading-[1.1] tracking-[-0.035em]" : row ? "line-clamp-2 text-[1.05rem] leading-snug tracking-[-0.015em]" : "line-clamp-3 text-[1.3rem] leading-[1.25] tracking-[-0.022em]",
          )}
        >
          <Link href={href} className="transition-colors duration-300 after:absolute after:inset-0 after:z-10 after:content-[''] group-hover:text-accent-ink">
            {article.title}
          </Link>
        </Heading>

        {!row && (
          <p className={cn("mt-4 text-muted-ink", featured ? "text-[1.05rem] leading-relaxed" : "line-clamp-2 flex-1 text-[15px] leading-relaxed")}>
            {article.description}
          </p>
        )}

        {!row && (
          <div className={cn("flex items-center justify-between gap-4", featured ? "mt-10 border-t border-line pt-6" : "mt-6")}>
            {featured ? (
              <span className="flex items-center gap-3">
                <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-ink font-display text-[15px] font-semibold text-white">M</span>
                <span className="text-[14px] leading-tight">
                  <span className="block font-medium text-ink">{article.author}</span>
                  <span className="text-muted">Coimbatore, India</span>
                </span>
              </span>
            ) : (
              <span className="text-[14.5px] font-medium text-surface transition-colors group-hover:text-accent-ink">Read article</span>
            )}
            <span
              aria-hidden
              className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-ink transition-[background-color,border-color,color,transform] duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white"
            >
              <ArrowUpRight className="size-[18px]" />
            </span>
          </div>
        )}
      </div>
    </article>
  );
}

function Cover({
  article,
  className,
  sizes,
  preload,
  pill,
}: {
  article: ArticleSummary;
  className: string;
  sizes: string;
  preload?: boolean;
  pill: boolean;
}) {
  return (
    <div aria-hidden className={cn("relative overflow-hidden bg-sand", className)}>
      {article.cover ? (
        <Image
          src={article.cover}
          alt=""
          fill
          preload={preload}
          unoptimized={skipImageOptimization(article.cover)}
          sizes={sizes}
          className="object-cover transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
        />
      ) : (
        <>
          <div className="absolute inset-0 bg-grid" />
          <div className="absolute -right-10 -top-16 size-56 glow-accent" />
          <div className="absolute -bottom-16 left-10 size-40 glow-wine" />
        </>
      )}
      {pill && (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink shadow-soft backdrop-blur-sm">
            {article.category}
          </span>
        </>
      )}
    </div>
  );
}
