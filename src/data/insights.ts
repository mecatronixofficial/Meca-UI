/**
 * Article types and helpers for /blogs. Articles come only from the blogs published in the
 * admin panel (src/lib/content.ts turns them into these blocks, rendered as semantic HTML).
 */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; /** Anchor for the table of contents */ id: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "note"; text: string }
  | { type: "img"; src: string; alt: string };

export interface Article {
  slug: string;
  title: string;
  description: string;
  category: string;
  published: string;
  author: string;
  /** Related service slug for internal linking ("" for none) */
  service: string;
  /** Cover image URL (admin-uploaded) */
  cover?: string;
  /** Marked "Featured" in the admin: leads the /blogs page */
  featured: boolean;
  body: Block[];
}

/** What a card needs: everything but the body, plus the reading time worked out from it. */
export type ArticleSummary = Omit<Article, "body"> & { minutes: number };

export const DEFAULT_CATEGORY = "From the team";

export function summarize({ body, ...article }: Article): ArticleSummary {
  return { ...article, minutes: readingTime({ ...article, body }) };
}

/** Section headings, for the article's table of contents. */
export const outline = (article: Article) =>
  article.body.flatMap((b) => (b.type === "h2" ? [{ id: b.id, text: b.text }] : []));

/** ~220 words per minute */
export function readingTime(article: Article) {
  const words = article.body
    .flatMap((b) => (b.type === "img" ? [] : "text" in b ? [b.text] : b.items))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00+05:30`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}
