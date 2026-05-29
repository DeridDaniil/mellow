import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "../ui/Icons";
import { Fish } from "../decor/Doodles";

type LegalShellProps = {
  eyebrow: string;
  title: string;
  updated: string;
  intro: ReactNode;
  children: ReactNode;
};

export function LegalShell({
  eyebrow,
  title,
  updated,
  intro,
  children,
}: LegalShellProps) {
  return (
    <article>
      {/* header */}
      <header className="relative overflow-hidden border-b-2 border-ink bg-gradient-to-b from-cloud to-paper">
        <div className="pointer-events-none absolute inset-0 bg-dots opacity-60" />
        <Fish className="pointer-events-none absolute right-[8%] top-10 hidden h-7 w-12 animate-swim text-accent-deep/50 md:block" />
        <div className="container-mellow relative py-14 sm:py-16">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-charcoal/70 transition-colors hover:text-ink"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
            Back to home
          </Link>
          <span className="eyebrow mt-6 flex">{eyebrow}</span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-3.5 py-1.5 text-sm font-bold shadow-offset-xs">
            Last updated: {updated}
          </p>
        </div>
      </header>

      {/* body */}
      <div className="container-mellow max-w-3xl py-12 sm:py-16">
        {/* demo notice */}
        <div className="card mb-10 bg-saffron p-5 sm:p-6">
          <p className="font-display text-sm font-extrabold uppercase tracking-[0.14em]">
            Portfolio / demo notice
          </p>
          <p className="mt-2 leading-relaxed text-charcoal/85">{intro}</p>
        </div>

        <div className="legal-prose space-y-10">{children}</div>

        <div className="mt-14 border-t-2 border-dashed border-ink/30 pt-8">
          <Link to="/#start" className="btn-primary group">
            Back to Mellow
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
        {heading}
      </h2>
      <div className="mt-3 space-y-3 leading-relaxed text-charcoal/85">
        {children}
      </div>
    </section>
  );
}
