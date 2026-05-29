import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import {
  EnergyIcon,
  FocusIcon,
  InsightIcon,
  MoodIcon,
  SleepIcon,
  TagIcon,
} from "../ui/Icons";

const features = [
  {
    icon: MoodIcon,
    tone: "bg-pink",
    title: "Mood check-ins",
    body: "Choose how you feel and add a short note.",
  },
  {
    icon: EnergyIcon,
    tone: "bg-mint",
    title: "Energy tracking",
    body: "See when your energy rises, drops, or stays steady.",
  },
  {
    icon: FocusIcon,
    tone: "bg-saffron",
    title: "Focus windows",
    body: "Notice the times when deep work feels easier.",
  },
  {
    icon: SleepIcon,
    tone: "bg-lavender",
    title: "Sleep notes",
    body: "Connect rest with focus and daily mood.",
  },
  {
    icon: TagIcon,
    tone: "bg-sky",
    title: "Habit tags",
    body: "Track tiny actions like walks, reading, stretching, or screen breaks.",
  },
  {
    icon: InsightIcon,
    tone: "bg-accent",
    title: "Weekly insights",
    body: "Review simple patterns without complicated analytics.",
  },
];

export function Features() {
  return (
    <section id="features" className="section bg-dots">
      <div className="container-mellow">
        <SectionHeading
          eyebrow="Features"
          title="Small check-ins. Clearer patterns."
          subtitle="Each part of Mellow is intentionally tiny — so reflection stays light, not laborious."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title} delay={(i % 3) * 0.08} as="div">
                <article className="card group h-full p-6 transition-all duration-200 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-offset-lg">
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-ink ${feature.tone} shadow-offset-xs transition-transform duration-200 group-hover:-rotate-6`}
                  >
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-extrabold">
                    {feature.title}
                  </h3>
                  <p className="mt-2.5 leading-relaxed text-charcoal/80">
                    {feature.body}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
