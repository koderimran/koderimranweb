/**
 * The client offer shown in the banner after the Services section on the home page (HomeOffer.tsx):
 * 20% off the quote for Google Ads, analytics and tracking, or website design.
 *
 * Everything the banner says lives here, so changing the offer (the percentage, the wording, ending it) is
 * a one-file edit. Keep it honest: no end date, countdown or "only N left" unless the owner really sets one,
 * and no price anywhere, because every service is a scope-based quote (the 20% comes off that quote).
 * The banner is not marked up as structured data: a discount is not something to claim to search engines.
 */
export const OFFER = {
  percent: 20,
  eyebrow: "Special client offer",
  title: "Save 20% on the three services that",
  titleAccent: "grow your business.",
  /** One short line under the heading (shown from 1024px up, where the banner has room for it). */
  text: "More buyers, trusted data, a site that converts. Pick one or all three for 20% off.",
  /** The three services the offer covers, in the order of the page. */
  services: [
    { key: "ads", label: "Google Ads" },
    { key: "analytics", label: "Analytics" },
    { key: "design", label: "Website Design" },
  ],
  /** Text on the ticket stub: the small label above the percentage, the pill beside it and the line under it. */
  stub: { unit: "OFF", caption: "on Ads, Analytics & Design" },
  cta: "Claim my 20% off",
  notes: ["Free 30-minute audit first", "Replies within 24 hours"],
  fineprint: "Applied to your scope-based quote. Mention this offer when you get in touch.",
} as const;
