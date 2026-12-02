import { createFileRoute } from "@tanstack/react-router";
import { breadcrumbId, breadcrumbJsonLd, pageHead, servicesJsonLd, webPageJsonLd } from "@/lib/seo";
import { PageHero, ServiceGrid, Process, SectionHead } from "@/components/Sections";
import { BundleModal } from "@/components/BundleModal";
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
      <PageHero eyebrow="Services" title="Websites, Ads & Analytics — All Under One Roof." text="Get professional website design, expert Google Ads management, and accurate analytics and conversion tracking, all delivered by one dedicated specialist to help your business grow." cta="Let’s Get Started" compact extraAction={<BundleModal />} />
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
