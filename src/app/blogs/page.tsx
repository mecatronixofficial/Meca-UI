import type { Metadata } from "next";
import { getArticles } from "../../lib/content";
import { pageMetadata } from "../../lib/seo";
import { summarize } from "../../data/insights";
import { PageHero } from "../../components/sections/PageHero";
import { ContactCTA } from "../../components/sections/ContactCTA";
import { Container, Section } from "../../components/ui/Container";
import { ArticleCard } from "../../components/insights/ArticleCard";
import { BlogExplorer } from "../../components/insights/BlogExplorer";

export const metadata: Metadata = pageMetadata({
  title: "Blog — Software, ERP & Web Development Insights",
  description:
    "Practical articles from the Mecatronix engineering team in Coimbatore on custom ERP software, business websites, AI automation, textile software and choosing the right technology.",
  path: "/blogs",
  keywords: [
    "custom ERP software benefits",
    "Next.js business website",
    "software for textile business",
    "business automation India",
    "technology stack for business application",
    "Mecatronix blog",
  ],
});

const monthYear = (iso: string) =>
  new Date(`${iso}T00:00:00+05:30`).toLocaleDateString("en-IN", { month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

export default async function BlogsPage() {
  // Newest first; only card data goes to the browser, never the article bodies
  const articles = (await getArticles()).map(summarize);
  const lead = articles.find((a) => a.featured) ?? articles[0];
  const topics = new Set(articles.map((a) => a.category)).size;

  return (
    <>
      <PageHero
        crumbs={[{ path: "/blogs", label: "Blogs" }]}
        eyebrow="The Mecatronix blog"
        title={<>Notes from the <span className="text-gradient">engineering desk.</span></>}
        intro="Practical writing for business owners and teams on software, operations and the technology decisions behind them. Written by the people who build it."
        aside={
          articles.length > 0 && (
            <dl className="grid grid-cols-3 divide-x divide-line overflow-hidden rounded-panel border border-line bg-white/80 shadow-soft backdrop-blur-sm">
              {[
                ["Articles", String(articles.length)],
                ["Topics", String(topics)],
                ["Updated", monthYear(articles[0].published)],
              ].map(([label, value]) => (
                <div key={label} className="px-4 py-6 sm:px-6">
                  <dt className="text-label text-muted">{label}</dt>
                  <dd className="mt-3 whitespace-nowrap font-display text-[clamp(1.2rem,0.9rem+0.9vw,1.65rem)] font-semibold tracking-[-0.03em] text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          )
        }
      />

      {lead ? (
        <>
          <section aria-label="Featured story" className="bg-white pb-6">
            <Container>
              <div className="motion-safe:animate-rise" style={{ animationDelay: "240ms" }}>
                <ArticleCard article={lead} variant="featured" headingLevel="h2" preload />
              </div>
            </Container>
          </section>

          {articles.length > 1 && (
            <Section labelledBy="articles-title" className="pt-16! lg:pt-24!">
              <Container>
                <div className="mb-10 flex items-end justify-between gap-6">
                  <h2 id="articles-title" className="text-h2 text-ink">
                    Latest <span className="text-gradient">articles.</span>
                  </h2>
                </div>
                <BlogExplorer articles={articles} leadSlug={lead.slug} />
              </Container>
            </Section>
          )}
        </>
      ) : (
        <Section>
          <Container>
            <p className="text-center text-lead text-muted-ink">New articles are on the way. Check back soon.</p>
          </Container>
        </Section>
      )}

      <ContactCTA
        title={<>Have a question we haven&apos;t covered? <span className="text-gradient">Ask us.</span></>}
        text="If you're weighing up a software decision, we're happy to talk it through, with no obligation."
      />
    </>
  );
}
