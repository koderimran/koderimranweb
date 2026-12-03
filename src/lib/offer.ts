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
  text: "Campaigns that bring in the right buyers, tracking you can trust and a website that turns visitors into customers. Choose the one your business needs most, or all three. Either way, 20% comes off your quote.",
  /** The three services the offer covers, in the order of the page. */
  services: [
    { key: "ads", label: "Google Ads", text: "Campaigns built for qualified leads and profitable sales" },
    { key: "analytics", label: "Analytics & Tracking", text: "Reliable GA4 and conversion data behind every decision" },
    { key: "design", label: "Website Design", text: "Shopify and WordPress stores made for results" },
  ],
  /** Short text on the ticket stub: "Save / 20% / OFF / on ...". */
  stub: { label: "Save", unit: "OFF", caption: "on Ads, Analytics & Design" },
  cta: "Claim my 20% off",
  notes: ["Free 30-minute audit first", "Replies within 24 hours"],
  fineprint: "Applied to your scope-based quote. Mention this offer when you get in touch.",
} as const;
