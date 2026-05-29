import { motion } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { Bubbles, Fish, Sparkle, Squiggle } from "../decor/Doodles";
import { CheckIcon, InsightIcon } from "../ui/Icons";

/* ------------------------------------------------------------------ *
 * "How it works" — the Mellow daily loop
 *
 * Composition: a copy column on the left, a faux-product "Today's loop"
 * card on the right that walks through three soft moves — a one-minute
 * check-in, a gentle pattern clue, and a tiny next-step suggestion. The
 * three steps are stations on a connected vertical timeline so the block
 * reads as a sequence, not three independent feature cards.
 * ------------------------------------------------------------------ */

type StepKind = "checkin" | "pattern" | "shift";

type Step = {
  n: string;
  tone: string;
  title: string;
  body: string;
  kind: StepKind;
};

const steps: readonly Step[] = [
  {
    n: "01",
    tone: "bg-mint",
    kind: "checkin",
    title: "Start with a tiny check-in.",
    body: "Pick your mood, energy, focus, and one small note. No long forms, no perfect journaling.",
  },
  {
    n: "02",
    tone: "bg-lavender",
    kind: "pattern",
    title: "Let patterns surface.",
    body: "Mellow connects your check-ins with habits like sleep, walks, screen breaks, or deep work windows.",
  },
  {
    n: "03",
    tone: "bg-saffron",
    kind: "shift",
    title: "Make one gentle shift.",
    body: "Choose a small next step for tomorrow — stretch, walk, start later, pause earlier, or protect a focus window.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="section relative overflow-hidden bg-gradient-to-b from-paper via-cloud/40 to-paper"
    >
      {/* atmospheric texture + ambient decor */}
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-50" />
      <Fish className="pointer-events-none absolute right-[6%] top-24 hidden h-6 w-12 animate-swim text-accent-deep/40 lg:block" />
      <Bubbles className="pointer-events-none absolute left-[4%] bottom-16 hidden h-20 w-10 text-ink/15 lg:block" />

      <div className="container-mellow relative grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-12">
        {/* ====================== LEFT: COPY ====================== */}
        <div className="lg:pt-6">
          <Reveal>
            <span className="eyebrow">
              <Sparkle className="h-3.5 w-3.5 text-accent-deep" />
              A tiny daily loop
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl lg:text-[2.85rem]">
              Your daily flow,
              <br />
              in{" "}
              <span className="relative inline-block">
                <span className="relative z-10">three soft</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-[-4px] bottom-1 z-0 h-[0.38em] -rotate-1 rounded bg-accent"
                />
              </span>{" "}
              moves.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal/80 sm:text-lg">
              Mellow turns a one-minute check-in into simple clues about your
              energy, focus, and habits — without making your day feel like a
              spreadsheet.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <ul className="mt-7 flex flex-wrap gap-2">
              {["One minute a day", "No pressure streaks", "Private by default"].map(
                (chip) => (
                  <li
                    key={chip}
                    className="rounded-full border-2 border-dashed border-ink/30 px-3 py-1 text-xs font-bold text-charcoal/75"
                  >
                    {chip}
                  </li>
                )
              )}
            </ul>
          </Reveal>
        </div>

        {/* ================ RIGHT: TODAY'S LOOP CARD ================ */}
        <Reveal delay={0.12} className="relative">
          <div className="card relative overflow-hidden bg-paper p-5 shadow-offset-lg sm:p-6 lg:p-7">
            {/* card header strip */}
            <div className="flex items-center justify-between gap-3 border-b-2 border-dashed border-ink/25 pb-4">
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-accent px-2.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.16em]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-ink/60 opacity-60" />
                  <span className="relative inline-block h-2 w-2 rounded-full bg-ink" />
                </span>
                Today&rsquo;s loop
              </span>
              <span className="text-xs font-bold text-charcoal/55">
                9:14 &middot; Thursday
              </span>
            </div>

            {/* vertical timeline of three stations */}
            <ol className="relative mt-6 space-y-5 sm:space-y-6">
              {/* connecting wavy line (decorative) — sits behind the badges */}
              <FlowLine />

              {steps.map((step, i) => (
                <motion.li
                  key={step.n}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    delay: 0.08 + i * 0.12,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative flex gap-4"
                >
                  {/* numbered badge */}
                  <span
                    className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink ${step.tone} font-display text-sm font-extrabold shadow-offset-xs`}
                  >
                    {step.n}
                  </span>

                  {/* station card */}
                  <div className="relative min-w-0 flex-1 rounded-2xl border-2 border-ink bg-paper p-4 shadow-offset-xs transition-all duration-200 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-offset-sm">
                    <h3 className="font-display text-base font-extrabold leading-snug sm:text-lg">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal/75">
                      {step.body}
                    </p>

                    <div className="mt-3.5">
                      {step.kind === "checkin" ? (
                        <CheckInPreview />
                      ) : step.kind === "pattern" ? (
                        <PatternPreview />
                      ) : (
                        <ShiftPreview />
                      )}
                    </div>
                  </div>
                </motion.li>
              ))}
            </ol>

            {/* small decor inside card */}
            <Fish className="pointer-events-none absolute bottom-3 right-5 h-5 w-10 animate-swim text-accent-deep/40" />
          </div>

          {/* squiggle bleed under the card */}
          <Squiggle className="pointer-events-none absolute -bottom-4 left-8 hidden h-3 w-32 text-accent-deep/40 sm:block" />
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ *
 * Decorative connecting flow line between the three step badges.    *
 * Sits absolutely behind the timeline so badges punch through it.   *
 * ------------------------------------------------------------------ */
function FlowLine() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 4 100"
      preserveAspectRatio="none"
      className="pointer-events-none absolute left-[22px] top-6 bottom-6 w-0.5 text-ink/30"
    >
      <path
        d="M2 0 Q 6 16, 2 32 T 2 64 T 2 100"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        strokeDasharray="3 4"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * Mini UI previews — one per step.                                   *
 * ------------------------------------------------------------------ */

function CheckInPreview() {
  const moods = [
    { label: "Calm", on: true },
    { label: "Tired", on: false },
    { label: "Focused", on: false },
    { label: "Restless", on: false },
  ];
  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-1.5">
        {moods.map((m) => (
          <span
            key={m.label}
            className={`inline-flex items-center gap-1 rounded-full border-2 border-ink px-2.5 py-0.5 text-[0.7rem] font-bold transition-colors ${
              m.on ? "bg-accent" : "bg-paper text-charcoal/65"
            }`}
          >
            {m.on && <span aria-hidden="true">●</span>}
            {m.label}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-2 text-[0.7rem] font-bold text-charcoal/65">
        <span>Energy</span>
        <div className="h-2 flex-1 overflow-hidden rounded-full border-2 border-ink bg-paper">
          <div className="h-full bg-accent" style={{ width: "68%" }} />
        </div>
        <span className="text-ink">68%</span>
      </div>

      <div className="flex items-start gap-2 rounded-xl border-2 border-dashed border-ink/30 bg-saffron px-2.5 py-1.5">
        <span className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-charcoal/60">
          Note
        </span>
        <span className="min-w-0 flex-1 text-xs font-medium leading-snug">
          Walked before work · clearer head
        </span>
      </div>
    </div>
  );
}

function PatternPreview() {
  return (
    <div className="rounded-xl border-2 border-ink bg-lavender px-3 py-2.5">
      <div className="flex items-start gap-2.5">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-paper">
          <InsightIcon className="h-3.5 w-3.5" />
        </span>
        <div className="min-w-0">
          <p className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-charcoal/60">
            Pattern clue
          </p>
          <p className="mt-0.5 text-sm font-bold leading-snug">
            Your focus usually rises after 7h+ sleep.
          </p>
          <p className="mt-1 text-[0.7rem] font-semibold text-charcoal/65">
            Wednesday energy dips are common too.
          </p>
        </div>
      </div>
    </div>
  );
}

function ShiftPreview() {
  const actions = [
    { glyph: "🚶", label: "Take a walk", on: true },
    { glyph: "🛡", label: "Protect 10–12", on: false },
    { glyph: "🌙", label: "Sleep earlier", on: false },
    { glyph: "📵", label: "Screen break", on: false },
  ];
  return (
    <div className="space-y-2">
      <p className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-charcoal/60">
        Tomorrow&rsquo;s gentle shift
      </p>
      <div className="flex flex-wrap gap-1.5">
        {actions.map((a) => (
          <span
            key={a.label}
            className={`inline-flex items-center gap-1 rounded-full border-2 border-ink px-2.5 py-0.5 text-[0.7rem] font-bold transition-all ${
              a.on
                ? "bg-accent shadow-offset-xs"
                : "bg-paper text-charcoal/65 hover:bg-ash"
            }`}
          >
            <span aria-hidden="true">{a.glyph}</span>
            {a.label}
            {a.on && <CheckIcon className="h-3 w-3" />}
          </span>
        ))}
      </div>
    </div>
  );
}
