import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const problems = [
  {
    emoji: "🎲",
    tone: "bg-pink",
    title: "You feel productive randomly",
    body: "Some days feel clear, others feel heavy — but it's hard to know why.",
  },
  {
    emoji: "🧩",
    tone: "bg-lavender",
    title: "Mood and habits are disconnected",
    body: "Sleep, stress, movement, and focus affect each other, but most tools track them separately.",
  },
  {
    emoji: "📚",
    tone: "bg-saffron",
    title: "Most trackers feel like homework",
    body: "Long forms and complicated charts make reflection feel like another obligation.",
  },
];

export function Problem() {
  return (
    <section className="section">
      <div className="container-mellow">
        <SectionHeading
          eyebrow="The problem"
          title={
            <>
              Your day has patterns.
              <br className="hidden sm:block" /> Most apps just ignore them.
            </>
          }
          subtitle="Mellow helps you connect how you feel with the small things that shape your day."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {problems.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} as="div">
              <article className="card group h-full p-6 transition-transform duration-200 hover:-translate-y-1">
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-ink ${item.tone} text-2xl shadow-offset-xs`}
                >
                  {item.emoji}
                </span>
                <h3 className="mt-5 font-display text-xl font-extrabold">
                  {item.title}
                </h3>
                <p className="mt-2.5 leading-relaxed text-charcoal/80">
                  {item.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
