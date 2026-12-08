import { getArticles } from "../../lib/content";
import { summarize } from "../../data/insights";
import { Container, Section } from "../ui/Container";
import { SectionHeading } from "../ui/Heading";
import { ArrowLink } from "../ui/Button";
import { ArticleCard } from "../insights/ArticleCard";
import { Reveal } from "../animations/Reveal";

export async function InsightsSection() {
  const articles = (await getArticles()).map(summarize);
  const first = articles.find((a) => a.featured) ?? articles[0];
  const rest = articles.filter((a) => a !== first).slice(0, 3);
  if (!first) return null;
  return (
    <Section compact labelledBy="insights-title">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="insights-title" eyebrow="Blogs" title="Ideas, engineering and insights." />
          <Reveal className="shrink-0">
            <ArrowLink href="/blogs">All blogs</ArrowLink>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-12">
            <ArticleCard article={first} variant="featured" />
          </Reveal>
          {rest.map((a, i) => (
            <Reveal key={a.slug} className="lg:col-span-4" style={{ "--reveal-delay": `${(i + 1) * 80}ms` } as React.CSSProperties}>
              <ArticleCard article={a} variant="row" />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
