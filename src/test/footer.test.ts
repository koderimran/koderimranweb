import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");

describe("Footer", () => {
  const chrome = read("src/components/SiteChrome.tsx");
  const footer = chrome.slice(chrome.indexOf("export function Footer"));
  const css = read("src/styles.css");

  it("keeps the links search engines and visitors rely on", () => {
    expect(footer).toContain('to="/services/$slug"');
    expect(footer).toContain("BUNDLE.path");
    expect(footer).toContain("SERVICES.map");
    expect(footer).toContain("SITE.socials");
  });

  it("shows the brand name as a decorative watermark built from SITE.brand", () => {
    expect(footer).toContain("SITE.brand.split");
    expect(footer).toMatch(/className="footer-watermark"\s+aria-hidden="true"/);
    expect(footer).toContain("wm-first");
    expect(footer).toContain("wm-last");
  });

  it("sizes the watermark from its own width, so the name runs edge to edge at every width", () => {
    const start = css.indexOf(".footer-watermark {");
    const block = css.slice(start, css.indexOf("}", start));
    const text = css.slice(css.indexOf(".footer-watermark > span {"), css.indexOf(".footer-watermark > span > span {"));

    expect(block).toContain("container-type: inline-size");
    expect(block).toContain("pointer-events: none");
    expect(text).toContain("100cqw / var(--wm-ratio)");
    // The optical size is pinned, so the width ratio does not change with the font size.
    expect(text).toContain("font-optical-sizing: none");
    expect(text).toContain('"opsz" 96');
  });

  it("nudges only the plain footer links on hover, not the pills or the button", () => {
    expect(css).toContain("footer .footer-link:hover");
    expect(footer).toContain("footer-link");
    expect(footer).not.toMatch(/rounded-full[^"]*footer-link/);
  });
});
