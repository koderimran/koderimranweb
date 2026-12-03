import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgePercent, BarChart3, Check, Clock, LayoutTemplate, Megaphone } from "lucide-react";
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
 * Offer banner for the home page, drawn as a ticket: a lime main part with the pitch and the button, a tear
 * line, and a dark stub with the big "20%". The colours are fixed (lime and deep green, not the theme
 * tokens) so the banner looks the same, and stays readable, in light and dark. Styles: `.offer-ticket*` in
 * styles.css. All wording comes from OFFER (src/lib/offer.ts).
 */
export function HomeOffer() {
  return (
    <Reveal>
      <div className="offer-ticket-wrap">
        <div className="offer-ticket">
          <div className="offer-ticket-main relative overflow-hidden p-6 sm:p-10 xl:p-12">
            <div className="offer-ticket-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <Spark className="right-6 top-6 size-6 text-[oklch(0.2_0.035_255/0.35)] sm:right-10 sm:top-9 sm:size-8" />
            <Spark className="right-16 top-14 size-3 text-[oklch(0.2_0.035_255/0.3)] sm:right-24 sm:top-20 sm:size-4" />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full bg-[oklch(0.235_0.035_155)] px-3.5 py-1.5 text-xs font-bold text-[oklch(0.96_0.008_95)]">
                <BadgePercent className="size-4 text-[oklch(0.90_0.17_128)]" aria-hidden="true" />
                {OFFER.eyebrow}
              </span>

              <h2 className="mt-5 max-w-2xl font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-[oklch(0.20_0.035_255)] sm:text-4xl lg:text-[2.75rem]">
                {OFFER.title}{" "}
                <em className="font-serif font-medium italic text-[oklch(0.3_0.07_150)]">{OFFER.titleAccent}</em>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[oklch(0.26_0.04_150)] sm:text-lg">{OFFER.text}</p>

              <ul className="mt-7 grid gap-3 md:grid-cols-3">
                {OFFER.services.map((service) => {
                  const Icon = ICONS[service.key];
                  return (
                    <li
                      key={service.key}
                      className="flex items-start gap-3 rounded-2xl border border-[oklch(0.2_0.035_255/0.12)] bg-[oklch(1_0_0/0.4)] p-3.5 md:flex-col md:gap-3 md:p-4"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[oklch(0.235_0.035_155)] text-[oklch(0.90_0.17_128)]" aria-hidden="true">
                        <Icon className="size-5" strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-bold leading-snug text-[oklch(0.20_0.035_255)]">{service.label}</p>
                        <p className="mt-1 text-sm leading-snug text-[oklch(0.28_0.04_150)]">{service.text}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6">
                <Link to="/contact" className="btn btn-lg offer-ticket-button w-full sm:w-auto">
                  {OFFER.cta} <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
                </Link>
                <ul className="flex flex-col gap-1.5 text-sm font-semibold text-[oklch(0.24_0.04_150)]">
                  {OFFER.notes.map((note, index) => (
                    <li key={note} className="flex items-center gap-2">
                      {index === OFFER.notes.length - 1 ? <Clock className="size-4 shrink-0" aria-hidden="true" /> : <Check className="size-4 shrink-0" strokeWidth={2.5} aria-hidden="true" />}
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-[oklch(0.3_0.04_150)]">{OFFER.fineprint}</p>
            </div>
          </div>

          <div className="offer-ticket-stub relative overflow-hidden" aria-hidden="true">
            <Spark className="right-5 top-5 size-5 text-[oklch(0.90_0.17_128/0.7)] lg:right-7 lg:top-7 lg:size-6" />
            <Spark className="bottom-6 left-8 hidden size-3.5 text-[oklch(0.90_0.17_128/0.5)] lg:block" />
            <div className="relative flex flex-row items-center justify-center gap-4 lg:flex-col lg:gap-0">
              <p className="hidden text-xs font-bold uppercase tracking-[0.28em] text-[oklch(0.90_0.17_128/0.85)] lg:block">{OFFER.stub.label}</p>
              <p className="offer-ticket-percent font-display font-extrabold text-[oklch(0.90_0.17_128)]">
                {OFFER.percent}
                <span className="offer-ticket-percent-sign">%</span>
              </p>
              <div className="flex flex-col items-start gap-2 lg:mt-1 lg:items-center">
                <span className="offer-ticket-off rounded-full bg-[oklch(0.90_0.17_128)] px-4 py-1.5 text-sm font-extrabold uppercase tracking-[0.22em] text-[oklch(0.20_0.035_255)]">
                  {OFFER.stub.unit}
                </span>
                <p className="text-sm font-medium text-[oklch(0.86_0.012_150)] lg:mt-3">{OFFER.stub.caption}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
