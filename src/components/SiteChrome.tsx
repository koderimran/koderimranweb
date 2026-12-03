import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE, SERVICES } from "@/lib/site";
import { BUNDLE } from "@/lib/bundle";
import { Reveal } from "@/components/Reveal";
import logo from "@/assets/koder-imran-brush.png.asset.json";
import darkLogo from "@/assets/koder-imran-neon-brush.png.asset.json";
import { useTheme } from "@/components/ThemeProvider";

function BrandLogo() {
  const { theme } = useTheme();
  return (
    <img
      src={theme === "dark" ? darkLogo.url : logo.url}
      alt="Koder Imran logo"
      className="brand-logo"
    />
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const label = theme === "light" ? "Switch to dark theme" : "Switch to light theme";
  return (
    <Button
      variant="ghost"
      size="icon"
      className="theme-toggle shrink-0"
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
      }}
      aria-label={label}
      title={label}
    >
      {/* Both icons stay mounted; CSS swaps them with a turn, so the change animates. */}
      <Moon className="theme-icon theme-icon-moon" aria-hidden="true" />
      <Sun className="theme-icon theme-icon-sun" aria-hidden="true" />
    </Button>
  );
}

const NAV = [
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const updateHeader = () => {
      setCompact((current) => window.scrollY > (current ? 24 : 80));
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header data-compact={compact} className="site-header rule-b sticky top-0 z-40 backdrop-blur">
      <div className="site-header-row container-page relative flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex items-center">
          <Link to="/" className="font-display inline-flex items-center text-lg font-bold" aria-label="Koder Imran — home">
            <span className="site-header-logo inline-flex items-center">
              <BrandLogo />
            </span>
          </Link>
        </div>

        <nav className="hidden items-center justify-center gap-8 lg:flex">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to} className="nav-link text-base font-semibold text-muted-foreground hover:text-foreground" activeProps={{ className: "text-foreground" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex lg:justify-self-end">
          <ThemeToggle />
          <Link to="/contact" className="btn btn-ink header-book-call inline-flex items-center rounded-full !p-1 !pl-5 text-sm font-bold">
            <span className="header-book-call-label">Book a free call</span> <span className="hero-audit-icon" aria-hidden="true"><ArrowUpRight className="size-4" /></span>
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <Button variant="ghost" size="icon" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <div className="animate-menu-in rule-t bg-muted/50 lg:hidden">
          <nav className="container-page flex flex-col items-stretch pb-6 pt-4 text-left">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="menu-item text-lg font-semibold text-muted-foreground hover:text-foreground" activeProps={{ className: "text-foreground" }}>
                {n.label}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-ink header-book-call header-book-call--block mt-4 flex w-full items-center justify-center gap-3 rounded-full !p-1 text-sm font-bold"><span className="header-book-call-label">Book a free call</span> <span className="hero-audit-icon" aria-hidden="true"><ArrowUpRight className="size-4" /></span></Link>
          </nav>
        </div>
      )}

    </header>
  );
}

/**
 * The closing call-to-action band. The wording can be changed per page; the defaults are the site-wide text.
 * `lead` is the first line of the heading, `accent` the second (in lime), `button` the label.
 */
export function CtaBand({
  lead = "Power Your Business Growth with",
  accent = "Websites, Ads & Analytics",
  button = "Get a free audit",
}: {
  lead?: string;
  accent?: string;
  button?: string;
} = {}) {
  return (
    <section className="container-page pt-12 pb-20">
      <Reveal className="relative overflow-hidden rounded-3xl border border-[oklch(0.34_0.025_155/0.45)] bg-[oklch(0.235_0.035_155)] px-5 py-9 sm:px-8 sm:py-12 text-[oklch(0.96_0.008_95)] shadow-[0_24px_60px_-38px_oklch(0.18_0.025_155/0.55)] backdrop-blur-sm md:px-14 md:py-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_120%_at_0%_0%,oklch(0.9_0.17_128/0.16),transparent_68%),radial-gradient(ellipse_65%_100%_at_100%_100%,oklch(0.62_0.09_205/0.12),transparent_72%)]" />
        <span className="cta-sweep" aria-hidden="true" />
        <div className="relative z-10 grid min-w-0 items-center gap-6 sm:gap-8 md:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-reveal w-full text-3xl font-bold md:text-5xl">
              <span className="block">{lead}</span>
              <span className="text-[oklch(90%_0.17_128)]">{accent}</span>
            </h2>
            <p className="text-reveal mt-4 text-[oklch(0.82_0.012_150)] md:max-w-xl">
              <strong className="font-bold text-[oklch(0.98_0.006_95)]">Free 30-Minute Audit</strong> of your website, tracking or Google Ads account — with clear recommendations to help you move forward.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <Link to="/contact" className="btn btn-lg btn-signal cta-band-button text-center">
              {button} <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="rule-t">
      <div className="container-page grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-12 lg:col-span-5">
          <p className="font-display text-xl font-bold">
            <span className="inline-flex h-12 items-center"><BrandLogo /></span>
          </p>
          <p className="mt-3 text-sm text-muted-foreground lg:max-w-sm">
            {SITE.name} — {SITE.role}. Helping e-commerce brands and service businesses grow with measurable results.
          </p>
        </div>
        <div className="text-sm md:col-span-6 lg:col-span-4">
          <p className="eyebrow mb-3">Services</p>
          <ul className="space-y-2 text-muted-foreground">
            {SERVICES.map((service) => (
              <li key={service.slug}><Link to="/services/$slug" params={{ slug: service.slug }}>{service.title}</Link></li>
            ))}
            <li><Link to={BUNDLE.path}>{BUNDLE.name}</Link></li>
          </ul>
        </div>
        <div className="text-sm md:col-span-6 lg:col-span-3">
          <p className="eyebrow mb-3">Contact</p>
          <ul className="space-y-2 text-muted-foreground">
            <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><a href={`tel:${SITE.phone}`}>{SITE.phone}</a></li>
            <li>{SITE.location}</li>
            <li className="flex flex-wrap gap-3 pt-2">
              {SITE.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer me" className="font-semibold text-foreground">
                  {s.label}
                </a>
              ))}
            </li>
          </ul>
        </div>
      </div>
      <div className="rule-t">
        <p className="container-page py-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {SITE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
