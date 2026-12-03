import { Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Check, Clock, LayoutTemplate, Megaphone } from "lucide-react";
import { OFFER } from "@/lib/offer";
import { Reveal } from "@/components/Reveal";

const ICONS = { ads: Megaphone, analytics: BarChart3, design: LayoutTemplate } as const;

/** A four-point sparkle, the one decorative shape of the banner. */
function Spark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
      <path d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z" fill="currentColor" />
    </svg>
  );
}

/**
 * Offer banner for the home page, drawn as a compact ticket: a lime main part with the pitch and the button,
 * a tear line, and a dark stub with the big "20%". It stays under 360px tall at every width, so it reads as a
 * banner and not as a section: phones keep only the heading, the button and the terms, wider screens add the
 * short line, the three service chips and the two reassurances. The colours are fixed (lime and deep green,
 * not the theme tokens) so it looks the same, and stays readable, in light and dark. Styles: `.offer-ticket*`
 * in styles.css. All wording comes from OFFER (src/lib/offer.ts).
 */
export function HomeOffer() {
  return (
    <Reveal>
      <div className="offer-ticket-wrap">
        <div className="offer-ticket">
          <div className="offer-ticket-main relative overflow-hidden px-5 py-6 sm:px-8 sm:py-7 xl:px-10 xl:py-8">
            <div className="offer-ticket-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <Spark className="right-8 top-6 hidden size-6 text-[oklch(0.2_0.035_255/0.35)] sm:block" />
            <Spark className="right-12 top-12 hidden size-3 text-[oklch(0.2_0.035_255/0.3)] sm:block" />

            <div className="relative">
              <h2 className="max-w-2xl font-display text-[1.6rem] font-extrabold leading-[1.08] tracking-tight text-[oklch(0.20_0.035_255)] sm:text-[1.9rem] lg:text-[2.1rem] xl:text-[2.3rem]">
                {OFFER.title}{" "}
                <em className="inline-block font-serif font-medium italic text-[oklch(0.3_0.07_150)]">{OFFER.titleAccent}</em>
              </h2>
              <p className="mt-2 hidden max-w-2xl text-[0.95rem] leading-snug text-[oklch(0.26_0.04_150)] lg:block">{OFFER.text}</p>

              <ul className="mt-4 hidden flex-wrap gap-2 md:flex">
                {OFFER.services.map((service) => {
                  const Icon = ICONS[service.key];
                  return (
                    <li
                      key={service.key}
                      className="flex items-center gap-2 rounded-full border border-[oklch(0.2_0.035_255/0.12)] bg-[oklch(1_0_0/0.4)] py-1 pl-1 pr-3.5 text-sm font-bold text-[oklch(0.20_0.035_255)]"
                    >
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[oklch(0.235_0.035_155)] text-[oklch(0.90_0.17_128)]" aria-hidden="true">
                        <Icon className="size-3.5" strokeWidth={1.9} />
                      </span>
                      {service.label}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-x-5 md:mt-5">
                <Link to="/contact" className="btn btn-lg offer-ticket-button w-full sm:w-auto">
                  {OFFER.cta} <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
                </Link>
                <ul className="hidden flex-col gap-1 text-[0.8125rem] font-semibold text-[oklch(0.24_0.04_150)] sm:flex">
                  {OFFER.notes.map((note, index) => (
                    <li key={note} className="flex items-center gap-2">
                      {index === OFFER.notes.length - 1 ? <Clock className="size-3.5 shrink-0" aria-hidden="true" /> : <Check className="size-3.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />}
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-3 text-xs leading-snug text-[oklch(0.3_0.04_150)]">{OFFER.fineprint}</p>
            </div>
          </div>

          <div className="offer-ticket-stub relative overflow-hidden" aria-hidden="true">
            <Spark className="right-5 top-5 hidden size-5 text-[oklch(0.90_0.17_128/0.7)] md:block" />
            <Spark className="bottom-5 left-6 hidden size-3 text-[oklch(0.90_0.17_128/0.5)] md:block" />
            <div className="relative flex flex-row items-center justify-center gap-4 md:flex-col md:gap-0">
              <p className="hidden text-center text-[0.625rem] font-bold uppercase tracking-[0.2em] text-[oklch(0.90_0.17_128/0.85)] md:block">{OFFER.eyebrow}</p>
              <p className="offer-ticket-percent font-display font-extrabold text-[oklch(0.90_0.17_128)] md:mt-2">
                {OFFER.percent}
                <span className="offer-ticket-percent-sign">%</span>
              </p>
              <div className="flex flex-col items-start gap-1.5 md:mt-2 md:items-center">
                <p className="text-[0.625rem] font-bold uppercase tracking-[0.2em] text-[oklch(0.90_0.17_128/0.85)] md:hidden">{OFFER.eyebrow}</p>
                <span className="offer-ticket-off rounded-full bg-[oklch(0.90_0.17_128)] px-3.5 py-1 text-xs font-extrabold uppercase tracking-[0.22em] text-[oklch(0.20_0.035_255)] md:text-sm">
                  {OFFER.stub.unit}
                </span>
                <p className="text-xs font-medium text-[oklch(0.86_0.012_150)] md:mt-2 md:text-center md:text-[0.8125rem]">{OFFER.stub.caption}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
