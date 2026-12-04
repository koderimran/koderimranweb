/**
 * The client offer: a percentage off the quote when a client chooses the E-commerce Service Package (BUNDLE in
 * bundle.ts). It is shown in two places that both read this file: the "Complete solution" section after the
 * Services section on the home page (HomePackage.tsx) and the slim offer strip under the hero of the package
 * page (src/routes/ecommerce-service-package.tsx).
 *
 * Changing the offer (the percentage, the wording, ending it) is a one-file edit. Keep it honest: no end date,
 * countdown or "only N left" unless the owner really sets one, and no price anywhere, because every service is
 * a scope-based quote (the percentage comes off that quote). The offer is not marked up as structured data: a
 * discount is not something to claim to search engines, and BUNDLE itself states no discount.
 */
const PERCENT = 20;

export const OFFER = {
  percent: PERCENT,
  /** Small label on the offer pill and the strip. */
  label: "Special client offer",
  /** The offer in one sentence (the strip on the package page, the box on the home section). */
  headline: `${PERCENT}% off your quote when you choose the package.`,
  fineprint: "Applied to your scope-based quote. Mention this offer when you get in touch.",
  /** The home section: for visitors who did not find one service that covers everything their store needs. */
  home: {
    eyebrow: "Complete solution",
    title: "Need the whole store sorted? Get everything in",
    titleAccent: "one package.",
    text: "Not sure which single service fits, or want one specialist for your whole e-commerce project? The E-commerce Service Package puts redesign, tracking and Google Ads in one plan, so your store, data and ads work together from day one.",
    cta: "Explore the E-commerce Package",
    /** The same button label on phones, where the full one would not fit on one line. */
    ctaShort: "Explore the Package",
    notes: ["Free 30-minute audit first", "Replies within 24 hours"],
  },
} as const;
