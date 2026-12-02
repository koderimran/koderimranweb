import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BUNDLE } from "@/lib/bundle";
import { breadcrumbId, breadcrumbJsonLd, pageHead, servicesJsonLd, webPageJsonLd } from "@/lib/seo";
import { PageHero, ServiceGrid, Process, SectionHead } from "@/components/Sections";
import { CtaBand } from "@/components/SiteChrome";
import { AmbientGrid } from "@/components/Ambient";

export const Route = createFileRoute("/services")({
  head: () =>
    pageHead("/services", {
      jsonLd: [
        webPageJsonLd("/services", "CollectionPage", { breadcrumb: { "@id": breadcrumbId("/services") } }),
        breadcrumbJsonLd("/services", "Services"),
        servicesJsonLd(),
      ],
    }),
  component: () => (
    <>
      <PageHero
        eyebrow="Services"
        title="Websites, Ads & Analytics — All Under One Roof."
        text="Get professional website design, expert Google Ads management, and accurate analytics and conversion tracking, all delivered by one dedicated specialist to help your business grow."
        cta="Let’s Get Started"
        compact
        // The one primary button of this hero: "Let’s Get Started" next to it is the secondary (outline) one.
        extraAction={
          <Link to={BUNDLE.path} className="btn btn-lg btn-signal w-full md:w-auto">
            View Bundle Package <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
          </Link>
        }
      />
      <section className="pb-14 md:pb-20"><ServiceGrid detailed /></section>
      <section className="ambient-grid-host container-page pb-6 md:pb-10">
        <AmbientGrid />
        <SectionHead eyebrow="Process" title="From first call to growth" />
        <Process />
      </section>
      <CtaBand />
    </>
  ),
});
