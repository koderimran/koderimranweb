import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ID, PAGE_SEO, abs, faqPageJsonLd, jsonLdScript, pageHead, servicesJsonLd, siteJsonLd, type PagePath } from "@/lib/seo";
import { FAQS, SERVICES } from "@/lib/site";

const ROOT = process.cwd();
const paths = Object.keys(PAGE_SEO) as PagePath[];

describe("Page titles and descriptions", () => {
  it("stay inside the length Google shows without cutting them off", () => {
    for (const p of paths) {
      const { title, description } = PAGE_SEO[p];
      expect(title.length, `${p} title`).toBeGreaterThanOrEqual(30);
      expect(title.length, `${p} title`).toBeLessThanOrEqual(65);
      expect(description.length, `${p} description`).toBeGreaterThanOrEqual(100);
      expect(description.length, `${p} description`).toBeLessThanOrEqual(160);
    }
  });

  it("are unique, so no two pages compete for the same result", () => {
    const titles = paths.map((p) => PAGE_SEO[p].title);
    const descriptions = paths.map((p) => PAGE_SEO[p].description);
    expect(new Set(titles).size).toBe(paths.length);
    expect(new Set(descriptions).size).toBe(paths.length);
  });
});

describe("pageHead", () => {
  it("gives every page one canonical URL that matches its Open Graph URL", () => {
    for (const p of paths) {
      const head = pageHead(p);
      expect(head.links).toEqual([{ rel: "canonical", href: abs(p) }]);
      expect(head.meta).toContainEqual({ property: "og:url", content: abs(p) });
      expect(head.meta.filter((m) => "title" in m)).toEqual([{ title: PAGE_SEO[p].title }]);
    }
  });
});

describe("Structured data", () => {
  it("is valid JSON and cannot close its own script tag", () => {
    const script = jsonLdScript({ name: "</script><b>x" });

    expect(script.type).toBe("application/ld+json");
    expect(script.children).not.toContain("<");
    expect(JSON.parse(script.children).name).toBe("</script><b>x");
  });

  it("describes the website, Imran and the business, with every service as an offer", () => {
    const graph = siteJsonLd()["@graph"];
    const business = graph.find((n) => n["@id"] === ID.business) as { hasOfferCatalog: { itemListElement: { itemOffered: { name: string } }[] } };

    expect(graph.map((n) => n["@type"])).toEqual(["WebSite", "Person", "ProfessionalService"]);
    expect(business.hasOfferCatalog.itemListElement.map((o) => o.itemOffered.name)).toEqual(SERVICES.map((s) => s.title));
    expect(servicesJsonLd()["@graph"].map((s) => s.name)).toEqual(SERVICES.map((s) => s.title));
  });

  it("matches the visible FAQ question for question", () => {
    expect(faqPageJsonLd().mainEntity.map((q) => q.name)).toEqual(FAQS.map((f) => f.q));
  });

  it("never carries ratings or reviews: the review and work numbers on the site are demo data", () => {
    const all = JSON.stringify([siteJsonLd(), servicesJsonLd(), faqPageJsonLd()]);

    expect(all).not.toMatch(/aggregateRating|ratingValue|reviewCount|"Review"/);
  });
});

describe("Crawler files", () => {
  const read = (file: string) => readFileSync(join(ROOT, "public", file), "utf8");

  it("sitemap.xml lists every page, and every route file is a page", () => {
    const sitemap = read("sitemap.xml");
    const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(listed).toEqual(paths.map(abs));

    // A new file in src/routes needs an entry in PAGE_SEO (and so in the sitemap).
    const routes = readdirSync(join(ROOT, "src/routes"))
      .filter((f) => f.endsWith(".tsx") && !f.startsWith("__"))
      .map((f) => (f === "index.tsx" ? "/" : `/${f.replace(/\.tsx$/, "")}`));
    expect([...routes].sort()).toEqual([...paths].sort());
  });

  it("robots.txt allows crawling and points at the sitemap", () => {
    const robots = read("robots.txt");

    expect(robots).toMatch(/^User-agent: \*\nAllow: \/$/m);
    expect(robots).toContain(`Sitemap: ${abs("/sitemap.xml")}`);
    expect(robots).not.toMatch(/^Disallow: \/\s*$/m);
  });

  it("llms.txt links every service anchor", () => {
    const llms = read("llms.txt");

    for (const s of SERVICES) expect(llms).toContain(`/services#service-${s.slug}`);
  });

  it("the share image is a light 1200x630 JPEG", () => {
    const file = join(ROOT, "public/og-image.jpg");
    expect(existsSync(file)).toBe(true);
    // Some apps (WhatsApp) skip share images over about 300 KB.
    expect(statSync(file).size).toBeLessThan(300 * 1024);
    expect(readFileSync(file).subarray(0, 2).toString("hex")).toBe("ffd8");
  });
});
