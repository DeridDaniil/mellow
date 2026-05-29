import { Link } from "react-router-dom";
import { Reveal } from "../ui/Reveal";
import { CheckIcon, LockIcon, ShieldIcon } from "../ui/Icons";
import { Bubbles, Fish } from "../decor/Doodles";

const badges = [
  "Private by default",
  "No public profiles",
  "No pressure streaks",
  "No medical claims",
];

export function Trust() {
  return (
    <section id="privacy" className="section">
      <div className="container-mellow">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border-2 border-ink bg-mint p-8 shadow-offset sm:p-12 lg:p-16">
            {/* decor */}
            <Bubbles className="pointer-events-none absolute bottom-6 right-10 hidden h-20 w-10 text-ink/15 lg:block" />
            <Fish className="pointer-events-none absolute right-[14%] top-10 hidden h-7 w-12 animate-swim text-accent-deep/60 lg:block" />

            <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
              {/* copy */}
              <div>
                <span className="eyebrow">
                  <LockIcon className="h-3.5 w-3.5" />
                  Privacy &amp; trust
                </span>
                <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl lg:text-[2.75rem]">
                  Your check-ins stay yours.
                </h2>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-charcoal/85">
                  Mellow is designed for personal reflection, not judgment. Your
                  mood notes, habits, and daily patterns are private by default.
                </p>
                <Link to="/privacy" className="btn-secondary mt-7">
                  Read the privacy policy
                </Link>
              </div>

              {/* badges */}
              <div className="grid gap-4 sm:grid-cols-2">
                {badges.map((badge, i) => (
                  <Reveal key={badge} delay={i * 0.06} as="div">
                    <div className="card flex items-center gap-3 p-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-accent">
                        <CheckIcon className="h-5 w-5" />
                      </span>
                      <span className="font-bold leading-tight">{badge}</span>
                    </div>
                  </Reveal>
                ))}
                <div className="card-flat col-span-full flex items-center gap-3 bg-paper p-4">
                  <ShieldIcon className="h-6 w-6 shrink-0 text-accent-deep" />
                  <p className="text-sm font-medium text-charcoal/80">
                    Mellow doesn't diagnose or treat anything — it's a gentle
                    reflection tool, not a medical service.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
