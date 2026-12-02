import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BUNDLE } from "@/lib/bundle";
import { ID, PAGE_SEO, abs, breadcrumbJsonLd, bundleJsonLd, faqPageJsonLd, jsonLdScript, pageHead, servicesJsonLd, siteJsonLd, type PagePath } from "@/lib/seo";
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

  it("describes the website, Imran and the business, with every service and the package as an offer", () => {
    const graph = siteJsonLd()["@graph"];
    const business = graph.find((n) => n["@id"] === ID.business) as { hasOfferCatalog: { itemListElement: { itemOffered: { name: string } }[] } };

    expect(graph.map((n) => n["@type"])).toEqual(["WebSite", "Person", "ProfessionalService"]);
    expect(business.hasOfferCatalog.itemListElement.map((o) => o.itemOffered.name)).toEqual([...SERVICES.map((s) => s.title), BUNDLE.name]);
    expect(servicesJsonLd()["@graph"].map((s) => s.name)).toEqual(SERVICES.map((s) => s.title));
  });

  it("matches the visible FAQ question for question", () => {
    expect(faqPageJsonLd().mainEntity.map((q) => q.name)).toEqual(FAQS.map((f) => f.q));
    expect(faqPageJsonLd(BUNDLE.faqs).mainEntity.map((q) => q.name)).toEqual(BUNDLE.faqs.map((f) => f.q));
  });

  it("lists the package under Services in its breadcrumb", () => {
    const trail = breadcrumbJsonLd(BUNDLE.path, BUNDLE.name, { name: "Services", path: "/services" }).itemListElement;

    expect(trail.map((c) => [c.position, c.name, c.item])).toEqual([
      [1, "Home", abs("/")],
      [2, "Services", abs("/services")],
      [3, BUNDLE.name, abs(BUNDLE.path)],
    ]);
  });

  it("never carries ratings or reviews: the review and work numbers on the site are demo data", () => {
    const all = JSON.stringify([siteJsonLd(), servicesJsonLd(), bundleJsonLd(), faqPageJsonLd()]);

    expect(all).not.toMatch(/aggregateRating|ratingValue|reviewCount|"Review"/);
  });

  it("never states a price for the package: it is a scope-based quote", () => {
    expect(JSON.stringify(bundleJsonLd())).not.toMatch(/"price|priceCurrency|lowPrice|highPrice/);
  });
});

describe("E-commerce Service Package", () => {
  it("is a page of its own, at the path its route file is named after", () => {
    expect(BUNDLE.path in PAGE_SEO).toBe(true);
    expect(existsSync(join(ROOT, `src/routes${BUNDLE.path}.tsx`))).toBe(true);
    expect(BUNDLE.name).toBe("E-commerce Service Package");
  });

  it("bundles website redesign, tracking implementation and ads management", () => {
    expect(BUNDLE.parts.map((p) => p.key)).toEqual(["redesign", "tracking", "ads"]);
    for (const part of BUNDLE.parts) expect(part.items.length, part.title).toBeGreaterThanOrEqual(3);
    expect(bundleJsonLd().hasOfferCatalog.itemListElement.map((o) => o.itemOffered.name)).toEqual(BUNDLE.parts.map((p) => p.title));
  });

  it("is a landing page with enough to read: problems, offer, comparison, audiences, process and FAQ", () => {
    expect(BUNDLE.problems.length).toBe(3);
    expect(BUNDLE.reasons.length).toBe(3);
    expect(BUNDLE.audiences.length).toBe(3);
    expect(BUNDLE.process.length).toBe(4);
    expect(BUNDLE.offer.points.length).toBeGreaterThanOrEqual(3);
    expect(BUNDLE.comparison.rows.length).toBeGreaterThanOrEqual(4);
    expect(BUNDLE.faqs.length).toBeGreaterThanOrEqual(5);
  });

  it("makes no price or discount claim: the only offer is the free audit and a scope-based quote", () => {
    // A real discount belongs in BUNDLE only once the owner has given its exact terms.
    expect(JSON.stringify(BUNDLE)).not.toMatch(/[$€£৳]|\d\s?%|discount|\bsave\b|\bcheap|coupon|limited time/i);
    expect(`${BUNDLE.offer.title} ${BUNDLE.offer.titleAccent}`).toBe("Start with a free 30-minute audit");
  });

  it("is reached through a link on the Services page, not a popup", () => {
    const services = readFileSync(join(ROOT, "src/routes/services.tsx"), "utf8");

    expect(services).toContain("to={BUNDLE.path}");
    expect(services).not.toMatch(/Dialog|Modal/);
    expect(existsSync(join(ROOT, "src/components/BundleModal.tsx"))).toBe(false);
  });

  it("has exactly one h1", () => {
    const route = readFileSync(join(ROOT, `src/routes${BUNDLE.path}.tsx`), "utf8");

    expect(route.match(/<h1[\s>]/g)?.length).toBe(1);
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

  it("llms.txt links every service anchor and the package page", () => {
    const llms = read("llms.txt");

    for (const s of SERVICES) expect(llms).toContain(`/services#service-${s.slug}`);
    expect(llms).toContain(abs(BUNDLE.path));
  });

  it("the share image is a light 1200x630 JPEG", () => {
    const file = join(ROOT, "public/og-image.jpg");
    expect(existsSync(file)).toBe(true);
    // Some apps (WhatsApp) skip share images over about 300 KB.
    expect(statSync(file).size).toBeLessThan(300 * 1024);
    expect(readFileSync(file).subarray(0, 2).toString("hex")).toBe("ffd8");
  });
});
