import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, ListOrdered } from "lucide-react";
import { skipImageOptimization } from "../../../lib/image";
import { formatDate, outline, summarize, type Block, type ArticleSummary } from "../../../data/insights";
import { getArticle, getArticles } from "../../../lib/content";
import { getService } from "../../../data/services";
import { SITE_URL, articleJsonLd, pageMetadata } from "../../../lib/seo";
import JsonLd from "../../../components/seo/JsonLd";
import { Breadcrumbs } from "../../../components/ui/Breadcrumbs";
import { Container, Section } from "../../../components/ui/Container";
import { ContactCTA } from "../../../components/sections/ContactCTA";
import { ArticleCard } from "../../../components/insights/ArticleCard";
import { ShareButtons, TableOfContents } from "../../../components/insights/ArticleTools";
import { serviceIcons } from "../../../components/ui/icons";

type Props = { params: Promise<{ slug: string }> };

// Blogs published in the admin after a build render on first visit
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getArticles()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return {};
  const meta = pageMetadata({
    title: article.title,
    description: article.description,
    path: `/blogs/${article.slug}`,
  });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: article.published,
      authors: [article.author],
      section: article.category,
    },
  };
}

function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case "p":
      return <p key={i}>{block.text}</p>;
    case "h2":
      return <h2 key={i} id={block.id}>{block.text}</h2>;
    case "h3":
      return <h3 key={i}>{block.text}</h3>;
    case "ul":
      return <ul key={i}>{block.items.map((it, j) => <li key={j}>{it}</li>)}</ul>;
    case "ol":
      return <ol key={i}>{block.items.map((it, j) => <li key={j}>{it}</li>)}</ol>;
    case "note":
      return <aside key={i} className="note">{block.text}</aside>;
    case "img":
      return (
        <figure key={i}>
          <Image
            src={block.src}
            alt={block.alt}
            width={1600}
            height={1000}
            unoptimized={skipImageOptimization(block.src)}
            sizes="(min-width: 1024px) 720px, 100vw"
            className="h-auto w-full rounded-card border border-line"
          />
        </figure>
      );
  }
}

/** Same topic first, then the newest of the rest. */
function relatedTo(current: ArticleSummary, all: ArticleSummary[]) {
  const others = all.filter((a) => a.slug !== current.slug);
  return [...others.filter((a) => a.category === current.category), ...others.filter((a) => a.category !== current.category)].slice(0, 3);
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle((await params).slug);
  if (!article) notFound();

  const path = `/blogs/${article.slug}`;
  const all = (await getArticles()).map(summarize);
  const summary = summarize(article);
  const index = all.findIndex((a) => a.slug === article.slug);
  const newer = index > 0 ? all[index - 1] : undefined;
  const older = index >= 0 ? all[index + 1] : undefined;
  const related = relatedTo(summary, all);
  const sections = outline(article);
  const service = getService(article.service);
  const ServiceIcon = service ? serviceIcons[service.slug] : null;
  const url = `${SITE_URL}${path}`;

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: article.title,
          description: article.description,
          path,
          published: article.published,
          author: article.author,
          section: article.category,
          image: article.cover ? new URL(article.cover, SITE_URL).toString() : undefined,
          words: article.body.reduce((n, b) => n + (b.type === "img" ? 0 : ("text" in b ? b.text : b.items.join(" ")).split(/\s+/).length), 0),
        })}
      />
      <Breadcrumbs crumbs={[{ path: "/blogs", label: "Blogs" }, { path, label: article.title }]} />
      <div aria-hidden className="reading-progress" />

      <header className="relative isolate overflow-hidden bg-white pt-[72px] text-ink">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_80%_at_20%_0%,black,transparent)]" />
          <div className="absolute -top-48 right-[-8%] h-[520px] w-[680px] glow-accent" />
        </div>
        <Container className="pb-12 pt-10 lg:pb-16 lg:pt-14">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 motion-safe:animate-rise">
              <Link href="/blogs" className="group/back inline-flex items-center gap-1.5 text-[14px] font-medium text-muted-ink hover:text-accent-ink">
                <ArrowLeft aria-hidden className="size-4 transition-transform group-hover/back:-translate-x-0.5" />
                All articles
              </Link>
              <span aria-hidden className="h-4 w-px bg-line-strong" />
              <Link
                href={`/blogs?topic=${encodeURIComponent(article.category)}`}
                className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent-ink hover:bg-accent hover:text-white"
              >
                {article.category}
              </Link>
            </div>

            <h1
              className="mt-7 font-display text-[clamp(2.1rem,1.2rem+3.4vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.042em] [text-wrap:balance] motion-safe:animate-lift"
              style={{ animationDelay: "60ms" }}
            >
              {article.title}
            </h1>
            <p className="text-lead mt-7 max-w-3xl text-muted-ink motion-safe:animate-lift" style={{ animationDelay: "120ms" }}>
              {article.description}
            </p>
          </div>

          <div
            className="mt-10 flex flex-col gap-6 border-t border-line pt-6 motion-safe:animate-rise sm:flex-row sm:items-center sm:justify-between"
            style={{ animationDelay: "180ms" }}
          >
            <div className="flex items-center gap-3.5">
              <span aria-hidden className="flex size-11 items-center justify-center rounded-full bg-ink font-display text-base font-semibold text-white">M</span>
              <div className="text-[14.5px] leading-tight">
                <p className="font-medium text-ink">{article.author}</p>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 text-muted-ink">
                  <time dateTime={article.published}>{formatDate(article.published)}</time>
                  <span aria-hidden>·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock aria-hidden className="size-3.5" /> {summary.minutes} min read
                  </span>
                </p>
              </div>
            </div>
            <ShareButtons url={url} title={article.title} />
          </div>
        </Container>
      </header>

      {article.cover && (
        <div className="bg-white">
          <Container>
            <div className="relative aspect-[16/10] overflow-hidden rounded-panel bg-sand shadow-window motion-safe:animate-rise sm:aspect-[21/10]" style={{ animationDelay: "240ms" }}>
              <Image
                src={article.cover}
                alt=""
                fill
                preload
                unoptimized={skipImageOptimization(article.cover)}
                sizes="(min-width: 1320px) 1240px, 100vw"
                className="object-cover"
              />
            </div>
          </Container>
        </div>
      )}

      <Section className="border-t-0! pt-14! lg:pt-20!">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            {sections.length > 1 && (
              <aside className="hidden lg:col-span-3 lg:block" aria-label="Table of contents">
                <div className="sticky top-28">
                  <p className="text-label flex items-center gap-2 text-muted">
                    <ListOrdered aria-hidden className="size-3.5" /> On this page
                  </p>
                  <nav className="mt-5" aria-label="Article sections">
                    <TableOfContents items={sections} />
                  </nav>
                  <p className="text-label mt-10 text-muted">Share</p>
                  <ShareButtons url={url} title={article.title} className="mt-4" />
                </div>
              </aside>
            )}

            <article className={sections.length > 1 ? "min-w-0 lg:col-span-8 lg:col-start-5 xl:col-span-7 xl:col-start-5" : "min-w-0 lg:col-span-8 lg:col-start-3"}>
              {sections.length > 2 && (
                <details className="group mb-10 rounded-card border border-line bg-paper lg:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-[15px] font-medium text-ink [&::-webkit-details-marker]:hidden">
                    <span className="inline-flex items-center gap-2"><ListOrdered aria-hidden className="size-4 text-accent" /> On this page</span>
                    <ArrowRight aria-hidden className="size-4 transition-transform group-open:rotate-90" />
                  </summary>
                  <ol className="space-y-2.5 border-t border-line px-5 py-4 text-[14.5px]">
                    {sections.map((s, i) => (
                      <li key={s.id} className="flex gap-3">
                        <span className="font-mono text-[11px] leading-[1.9] text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                        <a href={`#${s.id}`} className="text-muted-ink hover:text-accent-ink">{s.text}</a>
                      </li>
                    ))}
                  </ol>
                </details>
              )}

              <div className="article-prose">{article.body.map(renderBlock)}</div>

              {service && ServiceIcon && (
                <Link
                  href={`/services/${service.slug}`}
                  className="hover-card group relative mt-16 flex flex-col gap-5 overflow-hidden rounded-panel border border-line bg-white p-7 sm:flex-row sm:items-center sm:p-8"
                >
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                    <ServiceIcon aria-hidden className="size-7" strokeWidth={1.6} />
                  </span>
                  <span className="flex-1">
                    <span className="text-label block text-muted">Related service</span>
                    <span className="mt-2 block font-display text-[1.3rem] font-semibold tracking-[-0.02em] text-ink">{service.title}</span>
                    <span className="mt-1.5 block text-[15px] leading-relaxed text-muted-ink">{service.summary}</span>
                  </span>
                  <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong transition-[background-color,border-color,color,transform] duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                    <ArrowUpRight className="size-[18px]" />
                  </span>
                </Link>
              )}

              <div className="mt-12 overflow-hidden rounded-panel bg-ink p-7 text-white sm:p-9">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                  <span aria-hidden className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-accent font-display text-xl font-semibold">M</span>
                  <div>
                    <p className="text-label text-white/50">Written by</p>
                    <p className="mt-2 font-display text-[1.3rem] font-semibold tracking-[-0.02em]">{article.author}</p>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/70">
                      We design and build websites, custom software, ERP systems and mobile apps for businesses across Tamil Nadu and beyond, from our studio in Coimbatore. These articles come from the problems we solve every week.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] font-medium">
                      <Link href="/contact" className="inline-flex items-center gap-1.5 text-accent-glow hover:text-white">
                        Talk to the team <ArrowRight aria-hidden className="size-4" />
                      </Link>
                      <Link href="/about" className="text-white/70 hover:text-white">About Mecatronix</Link>
                    </div>
                  </div>
                </div>
              </div>

              {(older || newer) && (
                <nav aria-label="More articles" className="mt-12 grid gap-4 sm:grid-cols-2">
                  {older ? <PagerLink article={older} label="Previous article" /> : <span className="hidden sm:block" />}
                  {newer && <PagerLink article={newer} label="Next article" next />}
                </nav>
              )}
            </article>
          </div>
        </Container>
      </Section>

      {related.length > 0 && (
        <Section labelledBy="related-articles-title" tone="paper">
          <Container>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <h2 id="related-articles-title" className="text-h2 text-ink">
                Keep <span className="text-gradient">reading.</span>
              </h2>
              <Link href="/blogs" className="group/all inline-flex items-center gap-1.5 text-[15px] font-medium text-ink hover:text-accent-ink">
                All articles <ArrowRight aria-hidden className="size-4 transition-transform group-hover/all:translate-x-1" />
              </Link>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((a) => (
                <ArticleCard key={a.slug} article={a} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      <ContactCTA />
    </>
  );
}

function PagerLink({ article, label, next }: { article: ArticleSummary; label: string; next?: boolean }) {
  const Arrow = next ? ArrowRight : ArrowLeft;
  return (
    <Link
      href={`/blogs/${article.slug}`}
      className={`group flex flex-col gap-2 rounded-card border border-line bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-accent/30 hover:shadow-lift ${next ? "sm:items-end sm:text-right" : ""}`}
    >
      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted group-hover:text-accent-ink">
        {!next && <Arrow aria-hidden className="size-3.5" />}
        {label}
        {next && <Arrow aria-hidden className="size-3.5" />}
      </span>
      <span className="line-clamp-2 font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.015em] text-ink">{article.title}</span>
    </Link>
  );
}
