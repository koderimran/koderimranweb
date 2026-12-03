import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { OFFER } from "@/lib/offer";

const ROOT = process.cwd();

describe("Home offer banner", () => {
  it("offers 20% off the three services: ads, analytics and design", () => {
    expect(OFFER.percent).toBe(20);
    expect(OFFER.services.map((s) => s.key)).toEqual(["ads", "analytics", "design"]);
    // The wording follows the percentage, so changing OFFER.percent cannot leave a stale "20%" in the copy.
    for (const text of [OFFER.title, OFFER.text, OFFER.cta]) expect(text).toContain(`${OFFER.percent}%`);
  });

  it("states no price and puts no pressure on the visitor that the owner has not set", () => {
    // A deadline or a "limited" claim belongs here only when the offer really has one.
    expect(JSON.stringify(OFFER)).not.toMatch(/[$€£৳]|hurry|last chance|\bends\b|expires|limited|only \d|countdown|today only/i);
  });

  it("sits right after the Services section on the home page, before the work", () => {
    const home = readFileSync(join(ROOT, "src/routes/index.tsx"), "utf8");
    const services = home.indexOf("<HomeServices />");
    const offer = home.indexOf("<HomeOffer />");
    const work = home.indexOf('eyebrow="Selected work"');

    expect(services).toBeGreaterThan(-1);
    expect(offer).toBeGreaterThan(services);
    expect(work).toBeGreaterThan(offer);
  });
});
