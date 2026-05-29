import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { site, sectionLinks } from "../../lib/site";
import { Bubbles, Fish, Sparkle, Squiggle } from "../decor/Doodles";
import {
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  LockIcon,
} from "../ui/Icons";

/* ------------------------------------------------------------------ *
 * Lookups                                                            *
 * ------------------------------------------------------------------ */

const legalLinks = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms & Conditions", to: "/terms" },
];

const externalLinks = [
  { label: "GitHub", href: site.githubUrl },
  { label: "Live Demo", href: site.liveDemoUrl },
];

const trustChips = [
  "Private by default",
  "No public profiles",
  "No pressure streaks",
  "No medical claims",
];

/* ------------------------------------------------------------------ *
 * Footer                                                             *
 * ------------------------------------------------------------------ */

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-ink bg-ash">
      {/* background texture + ambient decor */}
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-50" />
      <Fish className="pointer-events-none absolute -top-3 left-[8%] hidden h-6 w-12 animate-swim-slow text-accent-deep/40 lg:block" />
      <Bubbles className="pointer-events-none absolute bottom-12 right-[6%] hidden h-20 w-10 text-ink/15 md:block" />

      <div className="container-mellow relative py-14 sm:py-16 lg:py-20">
        {/* ───── Top: brand send-off + summary cards ───── */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-6">
          {/* Brand send-off card */}
          <div className="card relative min-w-0 overflow-hidden bg-paper p-7 sm:p-9 lg:p-10">
            <Squiggle className="pointer-events-none absolute -left-3 bottom-7 h-3 w-32 text-accent-deep/40" />
            <Fish className="pointer-events-none absolute bottom-6 right-7 hidden h-7 w-12 animate-swim text-accent-deep/55 sm:block" />
            <Sparkle className="pointer-events-none absolute right-9 top-7 hidden h-5 w-5 text-pink sm:block" />

            <span className="eyebrow">
              <Sparkle className="h-3.5 w-3.5 text-accent-deep" />
              Mellow daily
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl lg:text-[2.6rem]">
              Keep your days
              <br />
              soft and trackable.
            </h2>
            <p className="mt-4 max-w-md break-words leading-relaxed text-charcoal/80">
              A calmer relationship with your mood, energy, and focus — one
              small check-in at a time.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/#product-preview" className="btn-primary group">
                Explore the demo
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/privacy" className="btn-secondary">
                Read the privacy policy
              </Link>
            </div>
          </div>

          {/* Right column: today's pulse + trust chips */}
          <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-1">
            {/* Pulse card */}
            <div className="card relative min-w-0 overflow-hidden bg-mint p-5">
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-charcoal/60">
                Today's pulse · sample
              </p>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="font-display text-4xl font-extrabold tracking-tight">
                  7.3
                  <span className="text-base font-bold text-charcoal/60">
                    /10
                  </span>
                </span>
                <span className="pill bg-paper text-xs">Mood ↗</span>
              </div>
              <div className="mt-4 h-3 w-full overflow-hidden rounded-full border-2 border-ink bg-paper">
                <div
                  className="h-full rounded-full bg-accent"
                  style={{ width: "73%" }}
                />
              </div>
              <p className="mt-2.5 text-xs font-semibold text-charcoal/70">
                Energy steady · focus rising
              </p>
            </div>

            {/* Trust pills card */}
            <div className="card relative min-w-0 bg-lavender p-5">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg border-2 border-ink bg-paper">
                  <LockIcon className="h-3.5 w-3.5" />
                </span>
                <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-charcoal/60">
                  Made gently
                </p>
              </div>
              <ul className="mt-3.5 flex flex-wrap gap-1.5">
                {trustChips.map((chip) => (
                  <li
                    key={chip}
                    className="inline-flex items-center gap-1 rounded-full border-2 border-ink bg-paper px-2.5 py-0.5 text-[0.7rem] font-bold"
                  >
                    <CheckIcon className="h-3 w-3 text-accent-deep" />
                    {chip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ───── Mid: brand + nav columns ───── */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-t-2 border-dashed border-ink/30 pt-10 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-charcoal/75">
              {site.description}
            </p>
            <Squiggle className="mt-5 h-3 w-28 text-accent-deep" />
          </div>

          <FooterNav title="Product" links={sectionLinks} />
          <FooterNav title="Legal" links={legalLinks} />

          {/* Elsewhere column — handles placeholder URLs */}
          <nav aria-label="Elsewhere">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-ink">
              Elsewhere
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {externalLinks.map((link) => {
                const isPlaceholder = link.href.startsWith("#");
                if (isPlaceholder) {
                  return (
                    <li key={link.label}>
                      <span
                        className="inline-flex cursor-not-allowed items-center gap-2 text-sm font-semibold text-charcoal/55"
                        title="Placeholder — wire up before publishing"
                      >
                        {link.label}
                        <span className="rounded-full border border-dashed border-ink/30 px-1.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide text-charcoal/55">
                          Soon
                        </span>
                      </span>
                    </li>
                  );
                }
                return (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group inline-flex items-center gap-1 text-sm font-semibold text-charcoal/80 transition-colors hover:text-ink"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* ───── Bottom: legal microbar ───── */}
        <div className="mt-12 flex flex-col gap-4 border-t-2 border-dashed border-ink/30 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-medium text-charcoal/70">
            © {new Date().getFullYear()} Mellow. A portfolio / demo project —
            not a medical product.
          </p>
          <div className="flex items-center gap-2 text-charcoal/65">
            <Fish className="h-4 w-7 text-accent-deep" />
            <span className="text-xs font-semibold">
              Built for self-reflection, not judgment.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ *
 * Sub-component                                                      *
 * ------------------------------------------------------------------ */

type FooterNavProps = {
  title: string;
  links: readonly { label: string; to?: string; href?: string }[];
};

function FooterNav({ title, links }: FooterNavProps) {
  return (
    <nav aria-label={title}>
      <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-ink">
        {title}
      </h3>
      <ul className="mt-4 flex flex-col gap-2.5">
        {links.map((link) => {
          const to = link.to ?? link.href ?? "/";
          return (
            <li key={`${title}-${link.label}`}>
              <Link
                to={to}
                className="text-sm font-semibold text-charcoal/80 transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
