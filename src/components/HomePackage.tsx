import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgePercent, BarChart3, Check, Clock, LayoutTemplate, Megaphone } from "lucide-react";
import { BUNDLE } from "@/lib/bundle";
import { OFFER } from "@/lib/offer";
import { Reveal } from "@/components/Reveal";
import { BundleHeroVisual } from "@/components/BundleVisuals";

const PART_ICONS = { redesign: LayoutTemplate, tracking: BarChart3, ads: Megaphone } as const;

/**
 * "Complete solution" section after the Services section on the home page. It is for the visitor who read the four
 * services and did not find one that covers everything an e-commerce project needs: it points to the E-commerce
 * Service Package landing page (redesign + tracking + ads) and says that the package carries the client offer.
 * The page has one primary button. The illustration is the package page's hero visual (tokens only, so it follows
 * light and dark). The offer pill is lime and dark whatever the theme, like the offer strip on the package page.
 * All wording comes from OFFER (src/lib/offer.ts) and BUNDLE (src/lib/bundle.ts).
 */
export function HomePackage() {
  const { home } = OFFER;

  return (
    <Reveal>
      <div className="relative overflow-hidden rounded-[2rem] border bg-card shadow-soft">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative grid items-center gap-6 px-5 py-8 sm:px-9 sm:py-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-8 lg:px-12 lg:py-9">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <p className="eyebrow">{home.eyebrow}</p>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[oklch(0.90_0.17_128)] px-3 py-1 text-xs font-extrabold text-[oklch(0.20_0.035_255)]">
                <BadgePercent className="size-3.5" aria-hidden="true" />
                {OFFER.percent}% off the package
              </span>
            </div>

            <h2 className="text-reveal mt-3 font-display text-3xl font-bold leading-[1.08] tracking-tight md:text-4xl lg:text-[2.6rem]">
              {home.title}{" "}
              <em className="accent-text inline-block font-serif font-medium italic">{home.titleAccent}</em>
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground md:max-w-xl">{home.text}</p>

            <ul className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
              {BUNDLE.parts.map((part) => {
                const Icon = PART_ICONS[part.key];
                return (
                  <li key={part.key} className="flex items-center gap-1.5 rounded-full border bg-background/80 py-1 pl-1 pr-3 text-[0.8125rem] font-bold sm:gap-2 sm:text-sm">
                    <span className="service-icon-tile grid size-7 shrink-0 place-items-center rounded-full border" aria-hidden="true">
                      <Icon className="size-3.5" strokeWidth={1.8} />
                    </span>
                    {part.title}
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 border-l-2 border-[oklch(0.90_0.17_128)] pl-4">
              <p className="text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">{OFFER.label}</p>
              <p className="mt-1 font-semibold leading-snug">{OFFER.headline}</p>
              <p className="mt-1 text-xs leading-snug text-muted-foreground">{OFFER.fineprint}</p>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-x-5">
              <Link to={BUNDLE.path} className="btn btn-lg btn-signal w-full sm:w-auto">
                <span className="sm:hidden">{home.ctaShort}</span>
                <span className="hidden sm:inline">{home.cta}</span>
                <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
              </Link>
              <ul className="hidden flex-col gap-1 text-[0.8125rem] font-semibold text-muted-foreground xl:flex">
                {home.notes.map((note, index) => (
                  <li key={note} className="flex items-center gap-2">
                    {index === home.notes.length - 1 ? <Clock className="size-3.5 shrink-0" aria-hidden="true" /> : <Check className="size-3.5 shrink-0 text-ring" strokeWidth={2.5} aria-hidden="true" />}
                    {note}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mx-auto hidden w-full min-w-0 max-w-[28rem] lg:block">
            <BundleHeroVisual />
          </div>
        </div>
      </div>
    </Reveal>
  );
}
