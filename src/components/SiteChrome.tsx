import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight, ArrowRight, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE, SERVICES } from "@/lib/site";
import { BUNDLE } from "@/lib/bundle";
import { Reveal } from "@/components/Reveal";
import { AmbientGlow } from "@/components/Ambient";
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
 * `lead` is the first line of the heading, `accent` the second (green serif italic), `button` the label.
 * Its look is the `.cta-band` class in styles.css: a light sage card in the light theme (soft lime and teal glow,
 * faint rings, a light bar that sweeps across), the deep green card in the dark theme.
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
      <Reveal className="cta-band relative isolate overflow-hidden rounded-3xl px-5 py-9 sm:px-8 sm:py-12 md:px-14 md:py-14">
        <span className="cta-sweep" aria-hidden="true" />
        <div className="relative z-10 grid min-w-0 items-center gap-6 sm:gap-8 md:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="text-reveal w-full text-3xl font-bold md:text-4xl lg:text-5xl">
              <span className="block">{lead}</span>
              <span className="cta-band-accent font-serif font-medium italic">{accent}</span>
            </h2>
            <p className="cta-band-text text-reveal mt-4 md:max-w-xl">
              <strong className="cta-band-strong font-bold">Free 30-Minute Audit</strong> of your website, tracking or Google Ads account — with clear recommendations to help you move forward.
            </p>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <Link to="/contact" className="btn btn-lg btn-signal text-center">
              {button} <ArrowRight className="btn-arrow size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

const FOOTER_PAGES = [{ to: "/", label: "Home" }, ...NAV] as const;

export function Footer() {
  const [first = "", ...rest] = SITE.brand.split(" ");

  return (
    <footer className="ambient-host relative isolate overflow-hidden">
      <AmbientGlow variant="package" />
      <div className="container-page grid gap-12 pt-16 pb-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-display text-xl font-bold">
            <span className="inline-flex h-12 items-center"><BrandLogo /></span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {SITE.name} — {SITE.role}. Helping e-commerce brands and service businesses grow with measurable results.
          </p>
          <ul className="mt-6 flex flex-wrap gap-1.5">
            {SITE.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="inline-flex items-center rounded-full border bg-card/70 px-3 py-1.5 text-[0.8125rem] font-semibold text-foreground hover:bg-accent"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3 lg:col-span-8 lg:pl-10">
          <div>
            <p className="eyebrow mb-4">Services</p>
            <ul className="space-y-3 text-muted-foreground">
              {SERVICES.map((service) => (
                <li key={service.slug}><Link to="/services/$slug" params={{ slug: service.slug }} className="footer-link">{service.title}</Link></li>
              ))}
              <li><Link to={BUNDLE.path} className="footer-link font-semibold text-foreground">{BUNDLE.name}</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4">Pages</p>
            <ul className="space-y-3 text-muted-foreground">
              {FOOTER_PAGES.map((page) => (
                <li key={page.to}><Link to={page.to} className="footer-link">{page.label}</Link></li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <p className="eyebrow mb-4">Contact</p>
            <ul className="space-y-3 text-muted-foreground">
              <li><a href={`mailto:${SITE.email}`} className="footer-link">{SITE.email}</a></li>
              <li><a href={`tel:${SITE.phone}`} className="footer-link">{SITE.phone}</a></li>
              <li>{SITE.location}</li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="container-page">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t py-5 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
            className="inline-flex items-center gap-1.5 font-semibold text-foreground"
          >
            Back to top <ArrowUp className="size-3.5" aria-hidden="true" />
          </button>
        </div>
        <div className="footer-watermark" aria-hidden="true">
          <span>
            <span className="wm-first">{first}</span> <span className="wm-last">{rest.join(" ")}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
