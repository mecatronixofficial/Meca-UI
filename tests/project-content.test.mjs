import { describe, expect, test } from "bun:test";
import { isWorksApi, mergeProjectContent, worksFromApi } from "../src/lib/project-content.ts";

const screenshot = "https://media.example.com/work/screenshot.jpg";
const work = (overrides = {}) => ({
  id: "work-1", title: "MK", is_active: true, project_id: null,
  info: [{ heading: "New work", details: "Project walkthrough", img: screenshot }],
  ...overrides,
});
const project = (overrides = {}) => ({
  id: "project-1", project_name: "Client website", project_image: "",
  short_description: "A client website", project_url: "", is_active: true,
  ...overrides,
});
const curated = {
  slug: "client-website", client: "Client website", industry: "Retail", industryKey: "retail",
  services: [], summary: "Website", overview: "Website", scope: [],
  images: [{ src: "https://media.example.com/old.jpg", alt: "Old", width: 1600, height: 1000 }],
  cover: { kind: "site", from: "#fff", to: "#eee", ink: "#000" },
};

describe("admin Work screenshots in the public portfolio", () => {
  test("a published standalone Work appears even with no API Projects", () => {
    const result = mergeProjectContent([], [], [work()]);
    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe("mk");
    expect(result[0].images[0].src).toBe(screenshot);
    expect(result[0].sections[0].details).toBe("Project walkthrough");
  });

  test("standalone Works survive an unavailable Projects endpoint", () => {
    expect(mergeProjectContent([curated], null, [work()]).map((entry) => entry.slug))
      .toEqual(["mk", "client-website"]);
  });

  test.each([
    ["Project.work_id", { work_id: "work-1" }, {}],
    ["Work.project_id", {}, { project_id: "project-1" }],
    ["Work.project.id", {}, { project: { id: "project-1" } }],
  ])("resolves %s without duplicating the Work", (_, projectFields, workFields) => {
    const result = mergeProjectContent([], [project(projectFields)], [work(workFields)]);
    expect(result).toHaveLength(1);
    expect(result[0].slug).toBe("client-website");
    expect(result[0].images[0].src).toBe(screenshot);
  });

  test("inactive Works and Works belonging to inactive Projects stay hidden", () => {
    expect(mergeProjectContent([], [], [work({ is_active: false })])).toEqual([]);
    expect(mergeProjectContent([], [project({ is_active: false })], [work({ project_id: "project-1" })])).toEqual([]);
  });

  test("screenshots uploaded to a curated project's Work replace its old cover", () => {
    const result = mergeProjectContent([curated], [project()], [work({ project_id: "project-1" })]);
    expect(result[0].images[0].src).toBe(screenshot);
    expect(curated.images[0].src).toBe("https://media.example.com/old.jpg");
  });

  test("a standalone Work matching a curated project enriches it without a duplicate", () => {
    const result = mergeProjectContent([curated], [], [work({ title: "Client website" })]);
    expect(result).toHaveLength(1);
    expect(result[0].images[0].src).toBe(screenshot);
    expect(curated.images[0].src).toBe("https://media.example.com/old.jpg");
  });

  test("image-only sections still supply a cover", () => {
    const result = mergeProjectContent([], [], [work({ info: [{ heading: "", details: "", img: screenshot }] })]);
    expect(result[0].images[0].src).toBe(screenshot);
  });
});

describe("case-study edits from mec-admin", () => {
  test("linked work updates the overview and scope while retaining the project summary", () => {
    const sections = [
      { heading: "Overview", details: "Updated summary", img: screenshot },
      { heading: "Delivery", details: "Updated delivery details", img: screenshot },
    ];
    const result = mergeProjectContent([curated], [project()], [work({ project_id: "project-1", info: sections })]);
    expect(result[0].summary).toBe("A client website");
    expect(result[0].overview).toBe("Updated summary\n\nUpdated delivery details");
    expect(result[0].scope).toEqual(["Overview", "Delivery"]);
    expect(curated.summary).toBe("Website");
  });

  test("a new case study can manage an existing website project without a backend Project", () => {
    const result = mergeProjectContent([curated], [], [work({ title: "Client website" })]);
    expect(result[0].summary).toBe("Project walkthrough");
    expect(result[0].overview).toBe("Project walkthrough");
    expect(result[0].scope).toEqual(["New work"]);
  });

  test("saved sections replace fallback sections so removed details stay removed", () => {
    const old = { ...curated, sections: [{ heading: "Old section", details: "Outdated", img: screenshot }] };
    const result = mergeProjectContent([old], [], [work({ title: "Client website" })]);
    expect(result[0].sections.map((section) => section.heading)).toEqual(["New work"]);
    expect(old.sections[0].heading).toBe("Old section");
  });

  test("project description edits apply when there is no case study", () => {
    const result = mergeProjectContent([curated], [project({ short_description: "Revised description" })], []);
    expect(result[0].summary).toBe("Revised description");
    expect(result[0].overview).toBe("Revised description");
  });
});


describe('publication metadata and curated fallbacks', () => {
  test('a hidden standalone work also hides a matching curated project', () => {
    expect(mergeProjectContent([curated], [], [work({title:'Client website',is_active:false})])).toEqual([]);
  });
  test('publication tombstones hide a curated fallback without publishing draft contents', () => {
    expect(mergeProjectContent([curated], [], [], ['client-website'])).toEqual([]);
  });
  test('unrelated curated content survives a hidden slug', () => {
    expect(mergeProjectContent([curated], [], [], ['different-project'])).toEqual([curated]);
  });
});

const item = (overrides = {}) => ({
  id: "w1", slug: "client-website", project_name: "Client website", project_image: "", short_description: "A client website",
  project_url: "", is_active: true, industry: "", industry_key: "", services: [], overview: "", challenge: "", solution: "",
  results: [], scope: [], stack: [], sections: [], position: 1, images: [], videos: [], client: null,
  ...overrides,
});

describe("Our works API (project/all with every detail)", () => {
  test("recognises the Our works API, not the older one", () => {
    expect(isWorksApi([item()])).toBe(true);
    expect(isWorksApi([project()])).toBe(false);
    expect(isWorksApi(null)).toBe(false);
  });

  test("maps every field and keeps the admin's order", () => {
    const result = worksFromApi([
      item({ id: "w2", slug: "second", project_name: "Second", position: 2 }),
      item({
        industry: "Home textile exports", industry_key: "textiles", services: ["web-development"], overview: "Overview",
        challenge: "Phone orders", solution: "Order desk", results: ["More orders", " "], scope: ["Catalogue"], stack: ["Next.js"],
        project_url: "example.com", images: [{ src: screenshot, alt: "" }], videos: [{ src: "https://media.example.com/v.mp4", title: "Demo" }],
        sections: [{ heading: "Delivery", details: "Shipped", img: "" }],
      }),
    ]);
    expect(result.map((w) => w.slug)).toEqual(["client-website", "second"]);
    const [w] = result;
    expect(w).toMatchObject({
      client: "Client website", industry: "Home textile exports", industryKey: "textiles", services: ["web-development"],
      summary: "A client website", overview: "Overview", challenge: "Phone orders", solution: "Order desk",
      results: ["More orders"], scope: ["Catalogue"], stack: ["Next.js"], url: "https://example.com",
    });
    expect(w.images[0]).toEqual({ src: screenshot, alt: "Client website screenshot", width: 1600, height: 1000 });
    expect(w.videos[0].title).toBe("Demo");
    expect(w.sections).toEqual([{ heading: "Delivery", details: "Shipped" }]);
  });

  test("fills gaps: industry filter from the industry name, scope from sections, overview from the summary", () => {
    const [w] = worksFromApi([item({ industry: "Garment exports", sections: [{ heading: "Storefront", details: "x", img: screenshot }] })]);
    expect(w.industryKey).toBe("textiles");
    expect(w.scope).toEqual(["Storefront"]);
    expect(w.overview).toBe("A client website");
    expect(w.images[0].src).toBe(screenshot);
    expect(w.challenge).toBeUndefined();
  });

  test("hidden works stay off and hand-written works only lend their cover", () => {
    const result = worksFromApi([item({ summary: "ignored" }), item({ id: "w3", slug: "hidden", is_active: false })], [curated]);
    expect(result).toHaveLength(1);
    expect(result[0].cover).toEqual(curated.cover);
    expect(result[0].images).toEqual([]);
  });
});
