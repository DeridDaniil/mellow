import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { sectionLinks } from "../../lib/site";
import {
  ArrowRight,
  ArrowUpRight,
  CloseIcon,
  LockIcon,
} from "../ui/Icons";
import { Bubbles, Fish, Sparkle } from "../decor/Doodles";

type Props = {
  open: boolean;
  onClose: () => void;
  ctaLabel: string;
  ctaTo: string;
};

/** Pastel tone + tiny emoji glyph for each nav link card. */
const linkStyles: Record<string, { tone: string; glyph: string }> = {
  Features: { tone: "bg-pink", glyph: "✦" },
  "How it works": { tone: "bg-mint", glyph: "↗" },
  Privacy: { tone: "bg-saffron", glyph: "✿" },
  FAQ: { tone: "bg-lavender", glyph: "?" },
};

export function MobileMenu({ open, onClose, ctaLabel, ctaTo }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Soft backdrop — sits below the panel but above the page. */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-ink/15 backdrop-blur-[3px] lg:hidden"
          />

          {/* Floating panel */}
          <motion.div
            key="panel"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mellow navigation"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-[72px] z-50 px-4 sm:top-[80px] sm:px-6 lg:hidden"
          >
            <div
              className="relative mx-auto max-w-md overflow-hidden rounded-3xl border-2 border-ink bg-paper shadow-offset-lg"
            >
              {/* decor */}
              <Bubbles className="pointer-events-none absolute -right-2 top-12 h-20 w-10 text-ink/12" />
              <Fish className="pointer-events-none absolute -bottom-2 right-5 h-7 w-12 animate-swim text-accent-deep/55" />
              <Sparkle className="pointer-events-none absolute left-5 top-3 h-5 w-5 text-pink" />

              <div className="relative p-4 sm:p-5">
                {/* Header row */}
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-accent px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.16em]">
                    <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                    Mellow menu
                  </span>

                  {/* Explicit close button — primary close affordance on
                      mobile (Escape and backdrop also close the panel). */}
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close menu"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-paper shadow-offset-xs transition-all duration-150 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:bg-accent hover:shadow-offset-sm active:translate-x-0 active:translate-y-0 active:shadow-none"
                  >
                    <CloseIcon className="h-5 w-5" />
                  </button>
                </div>

                {/* Nav as pastel mini-cards (2 col grid) */}
                <ul className="grid grid-cols-2 gap-3">
                  {sectionLinks.map((link, i) => {
                    const style =
                      linkStyles[link.label] ?? { tone: "bg-paper", glyph: "•" };
                    return (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.06 + i * 0.045,
                          duration: 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <Link
                          to={link.href}
                          onClick={onClose}
                          className={`group relative block h-full rounded-2xl border-2 border-ink ${style.tone} px-4 py-4 shadow-offset-xs transition-all duration-150 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-offset-sm active:translate-x-0 active:translate-y-0 active:shadow-none`}
                        >
                          <span
                            aria-hidden="true"
                            className="absolute right-3 top-3 text-base font-extrabold text-ink/55 transition-transform duration-200 group-hover:rotate-12 group-hover:text-ink"
                          >
                            {style.glyph}
                          </span>
                          <span className="block font-display text-base font-extrabold leading-tight">
                            {link.label}
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>

                {/* CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.06 + sectionLinks.length * 0.045,
                    duration: 0.28,
                  }}
                  className="mt-3"
                >
                  <Link
                    to={ctaTo}
                    onClick={onClose}
                    className="group flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-ink bg-ink px-5 py-4 text-base font-extrabold text-paper shadow-offset-sm transition-all duration-150 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-offset active:translate-x-0 active:translate-y-0 active:shadow-offset-xs"
                  >
                    {ctaLabel}
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.div>

                {/* Trust strip */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.32, duration: 0.3 }}
                  className="mt-3 flex items-center gap-2.5 rounded-2xl border-2 border-dashed border-ink/30 bg-mint/60 px-3.5 py-2.5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-paper">
                    <LockIcon className="h-3.5 w-3.5" />
                  </span>
                  <p className="text-xs font-bold leading-tight">
                    Private by default · your check-ins stay yours
                  </p>
                </motion.div>

                {/* Tiny secondary links (legal) */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.38, duration: 0.3 }}
                  className="mt-3 flex items-center justify-between text-xs font-bold text-charcoal/65"
                >
                  <Link
                    to="/privacy"
                    onClick={onClose}
                    className="group inline-flex items-center gap-1 hover:text-ink"
                  >
                    Privacy
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <span aria-hidden="true" className="text-charcoal/30">
                    ·
                  </span>
                  <Link
                    to="/terms"
                    onClick={onClose}
                    className="group inline-flex items-center gap-1 hover:text-ink"
                  >
                    Terms
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
