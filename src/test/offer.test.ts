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

  it("is a full-width band after the Services section on the home page, before the work, and leads to the package page", () => {
    const home = read("src/routes/index.tsx");
    const services = home.indexOf("<HomeServices />");
    const section = home.indexOf("<HomePackage />");
    const work = home.indexOf('eyebrow="Selected work"');

    expect(services).toBeGreaterThan(-1);
    expect(section).toBeGreaterThan(services);
    expect(work).toBeGreaterThan(section);
    // The component is the section itself (full width), not a card inside a boxed section.
    expect(home).not.toMatch(/<section[^>]*container-page[^>]*>\s*<HomePackage \/>/);

    const component = read("src/components/HomePackage.tsx");
    expect(component).toContain("to={BUNDLE.path}");
    // One primary button in the section.
    expect(component.match(/btn-signal/g)?.length).toBe(1);
    // A full-bleed section with the normal container inside, one step deeper than the page (not a card).
    expect(component).toMatch(/<section[^>]*home-package-band/);
    expect(component).toContain("container-page");
    expect(component).not.toContain("rounded-[2rem]");

    // Light theme: a light tint, not the deep green (that is for the dark theme only).
    const css = read("src/styles.css");
    const light = css.slice(css.indexOf(".home-package-band {"), css.indexOf("}", css.indexOf(".home-package-band {")));
    expect(light).toContain("oklch(0.9");
    expect(light).not.toContain("oklch(0.235");
    expect(css).toContain(":root.dark .home-package-band");
  });

  it("does not repeat the offer box or the two notes in the home band", () => {
    const component = read("src/components/HomePackage.tsx");

    expect(component).not.toContain("OFFER.headline");
    expect(component).not.toContain("OFFER.fineprint");
    expect(component).not.toContain("OFFER.label");
    expect(JSON.stringify(OFFER.home)).not.toMatch(/free 30|replies within|scope-based quote/i);
    expect("notes" in OFFER.home).toBe(false);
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
