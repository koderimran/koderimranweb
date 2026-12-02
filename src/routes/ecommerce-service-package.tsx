import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BarChart3, Check, LayoutTemplate, Megaphone, ShieldCheck, Wallet } from "lucide-react";
import { BUNDLE } from "@/lib/bundle";
import { ID, bundleJsonLd, breadcrumbId, breadcrumbJsonLd, faqPageJsonLd, pageHead, webPageJsonLd } from "@/lib/seo";
import { PageHero, SectionHead, SectionIntro, Faq } from "@/components/Sections";
import { CtaBand } from "@/components/SiteChrome";
import { AmbientGrid } from "@/components/Ambient";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/ecommerce-service-package")({
  head: () =>
    pageHead("/ecommerce-service-package", {
      jsonLd: [
        webPageJsonLd("/ecommerce-service-package", "WebPage", {
          mainEntity: { "@id": ID.bundle },
          breadcrumb: { "@id": breadcrumbId("/ecommerce-service-package") },
        }),
        breadcrumbJsonLd("/ecommerce-service-package", BUNDLE.name, { name: "Services", path: "/services" }),
        bundleJsonLd(),
        faqPageJsonLd(BUNDLE.faqs),
      ],
    }),
  component: EcommercePackage,
});

const PART_ICONS = { redesign: LayoutTemplate, tracking: BarChart3, ads: Megaphone } as const;

function EcommercePackage() {
  return (
    <>
      <PageHero
        eyebrow={BUNDLE.name}
        title="Redesign, Tracking & Ads for Your Online Store, in One Package."
        text={BUNDLE.summary}
        cta="Get a bundle quote"
        compact
      />

      <section className="container-page py-16 md:py-20">
        <SectionIntro
          eyebrow="What’s included"
          title={<>Three parts, <em className="accent-text font-serif font-medium italic">one package.</em></>}
          text="Each part is a full service on its own. In the package they are planned together and delivered in the right order."
        />
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {BUNDLE.parts.map((part, index) => {
            const Icon = PART_ICONS[part.key];
            return (
              <Reveal
                key={part.key}
                as="article"
                delay={index * 85}
                className={`home-service-card home-service-card--${index + 1} group relative isolate flex flex-col overflow-hidden rounded-[1.75rem] border bg-card`}
              >
                <div className="relative z-10 flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flow-root">
                    <span className="home-service-watermark float-right ml-3 select-none text-right text-[3.5rem] font-black leading-[0.85] tracking-[-0.09em] text-foreground/[0.055] sm:text-[5.5rem]" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="service-icon-tile grid size-12 place-items-center rounded-2xl border" aria-hidden="true">
                      <Icon className="size-6" strokeWidth={1.7} />
                    </span>
                    <div className="service-chip mt-5 inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold">
                      Part {index + 1} of {BUNDLE.parts.length}
                    </div>
                    <h3 className="home-service-title text-reveal mt-2 text-2xl font-bold leading-tight tracking-tight">{part.title}</h3>
                  </div>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{part.summary}</p>
                  <ul className="mt-5 space-y-3">
                    {part.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        <Check className="mt-0.5 size-4 shrink-0 text-ring" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-2 pt-6">
                    {part.tools.map((tool) => (
                      <span key={tool} className="pill rounded-full px-3 py-1.5 text-xs font-semibold">{tool}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="rule-t rule-b bg-secondary/50">
        <div className="container-page py-16 md:py-20">
          <SectionIntro
            eyebrow="Why one package"
            title={<>One specialist, one plan, <em className="accent-text font-serif font-medium italic">one result.</em></>}
          />
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {BUNDLE.reasons.map((reason, index) => (
              <Reveal key={reason.title} as="article" delay={index * 85} className="rounded-3xl border bg-card p-6 sm:p-8">
                <span className="process-journey-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 font-display text-xl font-bold leading-tight tracking-tight">{reason.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{reason.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="ambient-grid-host container-page py-16 md:py-20">
        <AmbientGrid />
        <SectionHead eyebrow="Process" title="From first call to growth, in four steps" />
        <ol className="process-journey mt-10">
          {BUNDLE.process.map((step, index) => (
            <li key={step.title} className="process-journey-step">
              <span className="process-journey-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div className="process-journey-copy">
                <h3 className="process-step-title">{step.title}</h3>
                <p>{step.text}</p>
              </div>
              <span className="process-journey-phase">PHASE {String(index + 1).padStart(2, "0")}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page pb-16 md:pb-20">
        <Reveal className="grid gap-6 rounded-[1.75rem] border bg-card p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10">
          <div className="min-w-0">
            <p className="eyebrow">Pricing</p>
            <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">One scope-based quote for the whole package.</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              Every store is different, so there is no fixed price list. After a free call about your store, your tracking and your ads, you get one quote that covers all three parts and confirms exactly what you receive.
            </p>
            <div className="mt-5 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <Wallet className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="text-sm font-medium">Scope-based quote</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="text-sm font-medium">Project-specific deliverables confirmed</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <Link to="/contact" className="btn btn-lg btn-ink">
              Get a bundle quote <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
            </Link>
            <Link to="/services" className="btn btn-lg btn-outline">
              See single services <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="container-page pb-6 md:pb-10">
        <SectionHead eyebrow="FAQ" title="About the package" />
        <Faq items={BUNDLE.faqs} />
      </section>

      <CtaBand />
    </>
  );
}
