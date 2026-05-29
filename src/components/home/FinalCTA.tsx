import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Bubbles, Cloud, Fish, Sparkle } from "../decor/Doodles";
import { ArrowRight } from "../ui/Icons";

export function FinalCTA() {
  return (
    <section id="start" className="section">
      <div className="container-mellow">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border-2 border-ink bg-accent p-10 text-center shadow-offset-lg sm:p-16"
        >
          {/* decor */}
          <Cloud className="pointer-events-none absolute left-8 top-8 hidden h-10 w-20 animate-drift text-ink/25 sm:block" />
          <Sparkle className="pointer-events-none absolute right-10 top-10 hidden h-8 w-8 text-ink/30 sm:block" />
          <Fish className="pointer-events-none absolute bottom-8 left-[18%] hidden h-8 w-14 animate-swim text-ink/40 sm:block" />
          <Fish className="pointer-events-none absolute right-[16%] top-[30%] hidden h-5 w-9 animate-swim-slow text-ink/25 sm:block" />
          <Bubbles className="pointer-events-none absolute bottom-6 right-12 hidden h-16 w-8 text-ink/20 sm:block" />

          <div className="relative mx-auto max-w-2xl">
            <span className="eyebrow mx-auto">
              <Sparkle className="h-3.5 w-3.5 text-accent-deep" />
              Ready when you are
            </span>
            <h2 className="mt-6 font-display text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
              Start noticing your patterns.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-charcoal/85">
              Build a calmer relationship with your mood, focus, and energy — one
              check-in at a time.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <Link
                to="/#product-preview"
                className="btn group border-2 border-ink bg-ink px-8 py-4 text-lg text-paper shadow-offset hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-offset-lg active:translate-x-[2px] active:translate-y-[2px] active:shadow-offset-xs"
              >
                Explore the demo
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <p className="text-sm font-semibold text-charcoal/70">
                Portfolio demo · no account needed
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
