import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { CheckIcon, InsightIcon, TagIcon } from "../ui/Icons";
import { Leaf } from "../decor/Doodles";

const solutions = [
  {
    icon: CheckIcon,
    tone: "bg-mint",
    title: "Daily check-ins",
    body: "Log mood, energy, focus, sleep, and notes in under a minute.",
  },
  {
    icon: InsightIcon,
    tone: "bg-pink",
    title: "Gentle pattern insights",
    body: "Notice what affects your better days without overanalyzing every detail.",
  },
  {
    icon: TagIcon,
    tone: "bg-saffron",
    title: "Tiny habit loops",
    body: "Build small routines that support your energy instead of chasing perfection.",
  },
];

export function Solution() {
  return (
    <section className="section pt-0">
      <div className="container-mellow">
        <div className="relative overflow-hidden rounded-3xl border-2 border-ink bg-ash bg-grid p-8 shadow-offset sm:p-12 lg:p-16">
          <Leaf className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rotate-12 text-accent-deep/25" />

          <SectionHeading
            eyebrow="The solution"
            title="A softer way to understand yourself."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {solutions.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={i * 0.08} as="div">
                  <article className="card h-full p-6 transition-transform duration-200 hover:-translate-y-1">
                    <span
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-ink ${item.tone} shadow-offset-xs`}
                    >
                      <Icon className="h-7 w-7" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-extrabold">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 leading-relaxed text-charcoal/80">
                      {item.body}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
