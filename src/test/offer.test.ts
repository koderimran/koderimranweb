import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BUNDLE } from "@/lib/bundle";
import { OFFER } from "@/lib/offer";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");

describe("Package offer", () => {
  it("is a percentage off the quote of the E-commerce Service Package", () => {
    expect(OFFER.percent).toBe(20);
    expect(BUNDLE.name).toBe("E-commerce Service Package");
    // The wording follows the percentage, so changing OFFER.percent cannot leave a stale "20%" in the copy.
    expect(OFFER.headline).toContain(`${OFFER.percent}%`);
    expect(OFFER.headline).toContain("package");
  });

  it("states no price and puts no pressure on the visitor that the owner has not set", () => {
    // A deadline or a "limited" claim belongs here only when the offer really has one.
    expect(JSON.stringify(OFFER)).not.toMatch(/[$€£৳]|hurry|last chance|\bends\b|expires|limited|only \d|countdown|today only/i);
  });

  it("is a section after the Services section on the home page, before the work, and leads to the package page", () => {
    const home = read("src/routes/index.tsx");
    const services = home.indexOf("<HomeServices />");
    const section = home.indexOf("<HomePackage />");
    const work = home.indexOf('eyebrow="Selected work"');

    expect(services).toBeGreaterThan(-1);
    expect(section).toBeGreaterThan(services);
    expect(work).toBeGreaterThan(section);

    const component = read("src/components/HomePackage.tsx");
    expect(component).toContain("to={BUNDLE.path}");
    // One primary button in the section.
    expect(component.match(/btn-signal/g)?.length).toBe(1);
  });

  it("replaced the old ticket banner: no HomeOffer component and no ticket styles are left", () => {
    expect(existsSync(join(ROOT, "src/components/HomeOffer.tsx"))).toBe(false);
    expect(read("src/routes/index.tsx")).not.toContain("HomeOffer");
    expect(read("src/styles.css")).not.toContain("offer-ticket");
  });

  it("is shown on the package page too, from the same OFFER, so the visitor finds it where it applies", () => {
    const page = read(`src/routes${BUNDLE.path}.tsx`);

    expect(page).toContain("OFFER.headline");
    expect(page).toContain("OFFER.fineprint");
  });

  it("is not part of the package's structured data", () => {
    expect(read("src/lib/seo.ts")).not.toContain("@/lib/offer");
  });
});
