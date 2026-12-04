import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgePercent, BarChart3, LayoutTemplate, Megaphone } from "lucide-react";
import { BUNDLE } from "@/lib/bundle";
import { OFFER } from "@/lib/offer";
import { Reveal } from "@/components/Reveal";

const PART_ICONS = { redesign: LayoutTemplate, tracking: BarChart3, ads: Megaphone } as const;

/**
 * "Complete solution" band after the Services section on the home page. It is for the visitor who read the four
 * services and did not find one that covers everything an e-commerce project needs: it points to the E-commerce
 * Service Package landing page (redesign + tracking + ads) with one primary button.
 *
 * It is a full-width section with the normal container (like the other home sections), on the same deep green as
 * the closing call-to-action band, so it reads as a quiet change of tone between the light Services and Selected
 * work sections. The colours are fixed (deep green, lime, off-white), not theme tokens, so it looks the same in
 * light and dark. The only offer wording here is the small lime pill; the full offer line lives on the package page.
 * All wording comes from OFFER (src/lib/offer.ts) and BUNDLE (src/lib/bundle.ts).
 */
export function HomePackage() {
  const { home } = OFFER;

  return (
    <section
      aria-labelledby="home-package-title"
      className="relative isolate overflow-hidden bg-[oklch(0.235_0.035_155)] text-[oklch(0.96_0.008_95)]"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_110%_at_0%_0%,oklch(0.9_0.17_128/0.16),transparent_68%),radial-gradient(ellipse_60%_100%_at_100%_100%,oklch(0.62_0.09_205/0.14),transparent_72%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(oklch(1_0_0/0.05)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/0.05)_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_65%_90%_at_75%_50%,black,transparent_78%)]"
        aria-hidden="true"
      />

      <div className="container-page grid items-center gap-8 py-12 md:gap-10 md:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:py-[4.5rem]">
        <Reveal className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[oklch(0.90_0.17_128)]">{home.eyebrow}</p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[oklch(0.90_0.17_128)] px-3 py-1 text-xs font-extrabold text-[oklch(0.20_0.035_255)]">
              <BadgePercent className="size-3.5" aria-hidden="true" />
              {home.pill}
            </span>
          </div>

          <h2
            id="home-package-title"
            className="text-reveal mt-4 font-display text-[2rem] font-bold leading-[1.08] tracking-tight sm:text-4xl md:text-[2.75rem]"
          >
            {home.title}{" "}
            <em className="inline-block font-serif font-medium italic text-[oklch(0.90_0.17_128)]">{home.titleAccent}</em>
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-[oklch(0.82_0.012_150)] md:text-lg">{home.text}</p>

          <div className="mt-7 md:mt-8">
            <Link to={BUNDLE.path} className="btn btn-lg btn-signal cta-band-button w-full text-center sm:w-auto">
              <span className="sm:hidden">{home.ctaShort}</span>
              <span className="hidden sm:inline">{home.cta}</span>
              <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={120} className="min-w-0">
          <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_30px_70px_-40px_oklch(0.12_0.03_155/0.9)] backdrop-blur-sm sm:p-6 lg:max-w-none">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[oklch(0.82_0.012_150)]">{home.cardLabel}</p>
              <span className="shrink-0 rounded-full border border-[oklch(0.90_0.17_128/0.4)] px-2.5 py-0.5 text-[0.6875rem] font-bold text-[oklch(0.90_0.17_128)]">
                {home.cardTag}
              </span>
            </div>

            <ol className="mt-5 flex flex-col gap-4">
              {BUNDLE.parts.map((part, index) => {
                const Icon = PART_ICONS[part.key];
                const isLast = index === BUNDLE.parts.length - 1;
                return (
                  <li key={part.key} className="relative flex items-start gap-4">
                    {!isLast && (
                      <span
                        className="absolute -bottom-4 left-[1.375rem] top-[2.75rem] border-l border-dashed border-[oklch(0.90_0.17_128/0.35)]"
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className="relative grid size-11 shrink-0 place-items-center rounded-xl border border-[oklch(0.90_0.17_128/0.35)] bg-[oklch(0.29_0.04_155)] text-[oklch(0.90_0.17_128)]"
                      aria-hidden="true"
                    >
                      <Icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-[oklch(0.90_0.17_128)]">Part 0{index + 1}</p>
                      <p className="mt-0.5 font-display text-lg font-bold leading-tight">{part.title}</p>
                      <p className="mt-0.5 text-sm text-[oklch(0.82_0.012_150)]">{part.tagline}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
