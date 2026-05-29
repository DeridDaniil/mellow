import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { Sparkle } from "../decor/Doodles";
import { MoodIcon } from "../ui/Icons";

const energy = [
  { d: "M", v: 48 },
  { d: "T", v: 64 },
  { d: "W", v: 34 },
  { d: "T", v: 72 },
  { d: "F", v: 82 },
  { d: "S", v: 58 },
  { d: "S", v: 67 },
];

// focus level per hour block (8:00 → 18:00)
const focusBlocks = [
  { h: "8", level: "low" },
  { h: "9", level: "low" },
  { h: "10", level: "high" },
  { h: "11", level: "high" },
  { h: "12", level: "med" },
  { h: "13", level: "low" },
  { h: "14", level: "med" },
  { h: "15", level: "high" },
  { h: "16", level: "med" },
  { h: "17", level: "low" },
];

const levelTone: Record<string, string> = {
  low: "bg-paper",
  med: "bg-sun",
  high: "bg-accent",
};

const moods = [
  { e: "😀", on: false },
  { e: "🙂", on: false },
  { e: "😌", on: true },
  { e: "😐", on: false },
  { e: "😞", on: false },
];

const habits = [
  { e: "🚶", label: "Walk", done: true },
  { e: "📖", label: "Reading", done: true },
  { e: "💧", label: "Water", done: true },
  { e: "🧘", label: "Stretch", done: false },
  { e: "📵", label: "Screen break", done: false },
];

function DashCard({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`card-flat bg-paper p-5 ${className}`}>
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal/55">
        {title}
      </p>
      <div className="mt-3.5">{children}</div>
    </div>
  );
}

export function ProductPreview() {
  return (
    <section id="product-preview" className="section">
      <div className="container-mellow">
        <SectionHeading
          eyebrow="Product preview"
          title="Everything you need to notice what changes your day."
          subtitle="A calm dashboard that turns tiny daily check-ins into gentle, readable patterns."
        />

        <Reveal className="mt-14">
          {/* App window frame */}
          <div className="overflow-hidden rounded-3xl border-2 border-ink bg-ash shadow-offset-lg">
            {/* window bar */}
            <div className="flex items-center justify-between gap-3 border-b-2 border-ink bg-paper px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full border-2 border-ink bg-pink" />
                <span className="h-3 w-3 rounded-full border-2 border-ink bg-saffron" />
                <span className="h-3 w-3 rounded-full border-2 border-ink bg-mint" />
              </div>
              <div className="hidden items-center gap-2 rounded-full border-2 border-ink bg-ash px-3 py-1 text-xs font-bold sm:flex">
                mellow.app · Today
              </div>
              <span className="rounded-full border-2 border-dashed border-ink/40 px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide text-charcoal/60">
                Sample data
              </span>
            </div>

            {/* dashboard grid */}
            <div className="grid grid-cols-1 gap-4 bg-dots p-4 sm:p-6 lg:grid-cols-12">
              {/* Mood check-in */}
              <DashCard title="Mood check-in" className="lg:col-span-4">
                <div className="flex items-center gap-2">
                  <MoodIcon className="h-5 w-5 text-charcoal/70" />
                  <span className="text-sm font-bold">How are you, really?</span>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  {moods.map((m, i) => (
                    <span
                      key={i}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink text-lg ${
                        m.on
                          ? "bg-accent shadow-offset-xs"
                          : "bg-paper opacity-70"
                      }`}
                    >
                      {m.e}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-sm font-semibold text-charcoal/70">
                  Selected: <span className="text-ink">Calm</span>
                </p>
              </DashCard>

              {/* Energy chart */}
              <DashCard title="Energy this week" className="lg:col-span-8">
                <div className="flex h-32 items-end justify-between gap-2 sm:gap-3">
                  {energy.map((bar, i) => (
                    <div key={i} className="flex h-full flex-1 items-end">
                      <div
                        className={`w-full rounded-md border-2 border-ink ${
                          bar.v < 40 ? "bg-pink" : "bg-accent"
                        }`}
                        style={{ height: `${bar.v}%` }}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-2 flex justify-between gap-2 sm:gap-3">
                  {energy.map((bar, i) => (
                    <span
                      key={i}
                      className="flex-1 text-center text-xs font-bold text-charcoal/60"
                    >
                      {bar.d}
                    </span>
                  ))}
                </div>
              </DashCard>

              {/* Focus timeline */}
              <DashCard title="Focus timeline" className="lg:col-span-7">
                <div className="flex items-end gap-1">
                  {focusBlocks.map((b, i) => (
                    <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                      <div
                        className={`w-full rounded-md border-2 border-ink ${
                          levelTone[b.level]
                        } ${
                          b.level === "high"
                            ? "h-12"
                            : b.level === "med"
                            ? "h-8"
                            : "h-5"
                        }`}
                      />
                      <span className="text-[0.6rem] font-bold text-charcoal/50">
                        {b.h}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-accent px-2.5 py-0.5 text-xs font-bold">
                  Deep work · 10:00–12:00
                </p>
              </DashCard>

              {/* Habit tags */}
              <DashCard title="Habit tags" className="lg:col-span-5">
                <div className="flex flex-wrap gap-2">
                  {habits.map((h) => (
                    <span
                      key={h.label}
                      className={`pill ${h.done ? "bg-mint" : "bg-paper opacity-70"}`}
                    >
                      <span>{h.e}</span>
                      {h.label}
                      {h.done && <span className="text-accent-deep">✓</span>}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-sm font-semibold text-charcoal/70">
                  3 of 5 tiny habits today
                </p>
              </DashCard>

              {/* Weekly insight */}
              <div className="card-flat relative overflow-hidden bg-lavender p-5 lg:col-span-12">
                <Sparkle className="pointer-events-none absolute -right-3 -top-3 h-16 w-16 text-pink" />
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-accent shadow-offset-xs">
                    <Sparkle className="h-5 w-5 text-ink" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-charcoal/55">
                      Weekly insight
                    </p>
                    <p className="mt-1 max-w-2xl font-display text-lg font-bold leading-snug sm:text-xl">
                      Your highest focus days usually happen after 7+ hours of
                      sleep and a morning walk.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
