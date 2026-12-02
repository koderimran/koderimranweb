/**
 * The E-commerce Service Package: website redesign, tracking implementation and ads management sold as one
 * package. It is built only from what the individual services already promise (see SERVICES in site.ts), and
 * it has no fixed price: like every service here it is a scope-based quote. The services page modal, the
 * package page, the sitemap and the structured data all read this one object.
 */
export const BUNDLE = {
  name: "E-commerce Service Package",
  /** Public URL path; also the file name of its route (src/routes/ecommerce-service-package.tsx). */
  path: "/ecommerce-service-package",
  /** One sentence, used in the modal and as the package page intro. */
  summary:
    "Your store redesigned, your tracking set up properly and your Google Ads running on clean data, all from one specialist and one plan.",
  parts: [
    {
      key: "redesign",
      title: "Website redesign",
      summary: "A faster, clearer Shopify or WordPress / WooCommerce store, redesigned around how your customers shop.",
      items: [
        "Storefront redesign on Shopify or WordPress / WooCommerce",
        "Product, collection and landing-page layouts built to convert",
        "Theme customisation and custom sections",
        "Checkout, speed and mobile usability improvements",
        "On-page SEO essentials",
      ],
      tools: ["Shopify", "Liquid", "WordPress", "WooCommerce", "Elementor Pro"],
    },
    {
      key: "tracking",
      title: "Tracking implementation",
      summary: "GA4, Google Tag Manager and conversion tracking, so every sale and lead is counted correctly.",
      items: [
        "GA4 setup, audit and configuration",
        "Google Tag Manager and e-commerce event tracking, from view_item to purchase",
        "Google Ads conversion tracking and enhanced conversions",
        "Meta Pixel, Conversions API and Consent Mode support",
        "Looker Studio dashboards and tracking QA",
      ],
      tools: ["GA4", "Google Tag Manager", "Meta CAPI", "Looker Studio"],
    },
    {
      key: "ads",
      title: "Ads management",
      summary: "Google Ads campaigns planned and optimised around your offer, running on the data from the steps before.",
      items: [
        "Google Ads account audit and campaign strategy",
        "Search, Shopping and Performance Max campaign setup",
        "Google Merchant Center feed setup and issue resolution",
        "Keyword research, ad copy and audience strategy",
        "Search-term reviews, optimisation and performance reporting",
      ],
      tools: ["Google Ads", "Merchant Center", "Keyword Planner", "GA4"],
    },
  ],
  /** Why one package beats three separate jobs; every point restates what the rest of the site already says. */
  reasons: [
    { title: "One specialist, one plan", text: "Your store, your data and your ads are planned together, so nothing gets lost between agencies." },
    { title: "Clean data before ad spend", text: "Tracking is built and tested before campaigns go live, so ads are optimised on numbers you can trust." },
    { title: "A store built to convert", text: "The redesign is shaped by what the tracking shows and what the ads need, not by looks alone." },
  ],
  process: [
    { title: "Discovery and store audit", text: "We review your store, your current tracking and your ad accounts, and agree on goals and a scope-based quote." },
    { title: "Redesign and build", text: "The storefront is redesigned and built on Shopify or WordPress / WooCommerce, with speed and mobile use in mind." },
    { title: "Tracking set up and tested", text: "GA4, Tag Manager and conversion events are implemented and checked before any ad budget goes live." },
    { title: "Ads launch and optimisation", text: "Google Ads campaigns launch on clean data and are reviewed and optimised on an ongoing basis." },
  ],
  faqs: [
    {
      q: "What is the E-commerce Service Package?",
      a: "It is Koder Imran's bundled service for online stores: website redesign, tracking implementation and Google Ads management delivered together by one specialist, instead of hiring three different people for them.",
    },
    {
      q: "Which platforms does the package cover?",
      a: "The redesign is done on Shopify or on WordPress with WooCommerce. Tracking and ads work with either platform.",
    },
    {
      q: "Can I order only one part of the package?",
      a: "Yes. Web analytics and tracking, paid ads management, Shopify design and WordPress design are all available as separate services on the Services page. The package is for stores that want all three parts to work together.",
    },
    {
      q: "How much does the E-commerce Service Package cost?",
      a: "There is no fixed price list. Every store is different, so the package is a scope-based quote, confirmed after a free call about your store, your tracking and your ads.",
    },
  ],
} as const;
