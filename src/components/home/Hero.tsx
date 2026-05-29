import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Bubbles, Cloud, Fish, Sparkle } from "../decor/Doodles";
import { ArrowRight, MoodIcon, SleepIcon } from "../ui/Icons";

/* ------------------------------------------------------------------ *
 * Floating insight cards shown around the check-in card.
 * ------------------------------------------------------------------ */
const floatingInsights = [
  {
    label: "Best focus",
    value: "10:00–12:00",
    tone: "bg-mint",
    // desktop placement
    pos: "lg:-left-10 lg:top-6",
    float: "animate-bob",
  },
  {
    label: "Mood trend",
    value: "Improving ↗",
    tone: "bg-pink",
    pos: "lg:-right-8 lg:top-24",
    float: "animate-bob-slow",
  },
  {
    label: "Streak",
    value: "3-day streak 🔥",
    tone: "bg-saffron",
    pos: "lg:-left-12 lg:bottom-16",
    float: "animate-bob-slow",
  },
  {
    label: "Heads up",
    value: "Low energy on Wed",
    tone: "bg-lavender",
    pos: "lg:-right-12 lg:bottom-6",
    float: "animate-bob",
  },
];

function MeterBar({ value, className = "" }: { value: number; className?: string }) {
  return (
    <div className="h-3 w-full overflow-hidden rounded-full border-2 border-ink bg-paper">
      <div
        className={`h-full rounded-full ${className}`}
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b-2 border-ink bg-gradient-to-b from-sky via-cloud to-paper">
      {/* atmospheric texture + decor */}
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-60" />
      <Cloud className="pointer-events-none absolute left-[6%] top-16 hidden h-12 w-24 animate-drift text-ink/30 md:block" />
      <Cloud className="pointer-events-none absolute right-[10%] top-28 hidden h-9 w-20 animate-drift text-ink/20 md:block [animation-delay:1.5s]" />
      <Fish className="pointer-events-none absolute left-[4%] bottom-24 hidden h-7 w-12 animate-swim text-accent-deep/70 lg:block" />
      <Fish className="pointer-events-none absolute right-[6%] top-[42%] hidden h-5 w-9 animate-swim-slow text-ink/30 lg:block" />
      <Bubbles className="pointer-events-none absolute left-[14%] bottom-10 hidden h-16 w-8 text-ink/20 lg:block" />

      <div className="container-mellow relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-24">
        {/* ---------------- Left: copy ---------------- */}
        <div className="relative z-10 max-w-xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="eyebrow"
          >
            <Sparkle className="h-3.5 w-3.5 text-accent-deep" />
            Mood &amp; focus tracker
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-[2.75rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Track your mood.
            <br />
            Find your{" "}
            <span className="relative inline-block">
              <span className="relative z-10">flow</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-[-6px] bottom-1.5 z-0 h-[0.42em] -rotate-1 rounded bg-accent"
              />
            </span>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-charcoal/85"
          >
            A playful daily tracker for understanding your energy, focus, habits,
            and emotional patterns — one simple check-in at a time.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link to="/#start" className="btn-primary group">
              Start tracking
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link to="/#how-it-works" className="btn-secondary">
              See how it works
            </Link>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.28 }}
            className="mt-7 flex flex-wrap gap-2 text-charcoal/80"
          >
            {["1-minute check-ins", "Private by default", "No streak pressure"].map(
              (chip) => (
                <li
                  key={chip}
                  className="rounded-full border-2 border-dashed border-ink/30 px-3 py-1 text-xs font-bold"
                >
                  {chip}
                </li>
              )
            )}
          </motion.ul>
        </div>

        {/* ---------------- Right: check-in card + floating insights ---------------- */}
        <motion.div
          initial={{ opacity: 0, y: 28, rotate: -1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:mx-0"
        >
          {/* main card */}
          <div className="card relative z-10 rotate-1 p-6 shadow-offset-lg sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-charcoal/60">
                  Today's check-in
                </p>
                <p className="font-display text-xl font-extrabold">Thursday, 9:14</p>
              </div>
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-ink bg-accent text-2xl shadow-offset-xs">
                🐟
              </span>
            </div>

            <div className="mt-6 space-y-5">
              {/* Mood */}
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-charcoal/70">
                  <MoodIcon className="h-5 w-5" /> Mood
                </span>
                <span className="pill bg-mint">Calm 😌</span>
              </div>

              {/* Energy */}
              <div>
                <div className="mb-1.5 flex items-center justify-between text-sm font-bold">
                  <span className="text-charcoal/70">Energy</span>
                  <span>72%</span>
                </div>
                <MeterBar value={72} className="bg-accent" />
              </div>

              {/* Focus */}
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-charcoal/70">Focus</span>
                <span className="flex items-center gap-1.5">
                  {[1, 2, 3].map((n) => (
                    <span
                      key={n}
                      className={`h-3 w-7 rounded-full border-2 border-ink ${
                        n <= 2 ? "bg-sun" : "bg-paper"
                      }`}
                    />
                  ))}
                  <span className="ml-1 text-sm font-bold">Medium</span>
                </span>
              </div>

              {/* Sleep */}
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-charcoal/70">
                  <SleepIcon className="h-5 w-5" /> Sleep
                </span>
                <span className="pill bg-lavender">7h 20m</span>
              </div>

              {/* Note */}
              <div className="rounded-xl border-2 border-ink bg-saffron px-4 py-3">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal/60">
                  Note
                </p>
                <p className="mt-0.5 font-medium">Felt better after a walk.</p>
              </div>
            </div>

            <button
              type="button"
              className="btn-primary mt-6 w-full"
              tabIndex={-1}
              aria-hidden="true"
            >
              Save check-in
            </button>
          </div>

          {/* floating insight cards — absolute on desktop, grid on mobile */}
          {floatingInsights.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.5 + i * 0.12 }}
              className={`absolute z-20 hidden lg:block ${card.pos}`}
            >
              <div className={`${card.float}`}>
                <div
                  className={`card-flat ${card.tone} px-4 py-2.5 shadow-offset-sm`}
                >
                  <p className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-charcoal/60">
                    {card.label}
                  </p>
                  <p className="text-sm font-extrabold">{card.value}</p>
                </div>
              </div>
            </motion.div>
          ))}

          {/* small fish near the card */}
          <Fish className="pointer-events-none absolute -bottom-6 right-8 z-0 h-6 w-11 animate-swim text-accent-deep lg:hidden" />
        </motion.div>

        {/* mobile insight row */}
        <div className="grid grid-cols-2 gap-3 lg:hidden">
          {floatingInsights.map((card) => (
            <div
              key={card.label}
              className={`card-flat ${card.tone} px-3.5 py-2.5`}
            >
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.12em] text-charcoal/60">
                {card.label}
              </p>
              <p className="text-sm font-extrabold">{card.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
