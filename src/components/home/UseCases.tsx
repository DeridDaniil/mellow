import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const cases = [
  {
    emoji: "🎓",
    tone: "bg-saffron",
    title: "Students",
    body: "Understand study energy, exam stress, and rest patterns.",
  },
  {
    emoji: "🎨",
    tone: "bg-pink",
    title: "Creators",
    body: "Notice when ideas, focus, and motivation come easier.",
  },
  {
    emoji: "💻",
    tone: "bg-mint",
    title: "Remote workers",
    body: "Track energy dips and build healthier work rhythms.",
  },
  {
    emoji: "🌱",
    tone: "bg-lavender",
    title: "Routine builders",
    body: "Create small habits without turning life into a productivity spreadsheet.",
  },
];

export function UseCases() {
  return (
    <section className="section bg-ash">
      <div className="container-mellow">
        <SectionHeading
          eyebrow="Who it's for"
          title="Made for people with real, changing days."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {cases.map((item, i) => (
            <Reveal key={item.title} delay={(i % 2) * 0.08} as="div">
              <article className="card group flex h-full items-start gap-5 p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-7">
                <span
                  className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border-2 border-ink ${item.tone} text-3xl shadow-offset-xs transition-transform duration-200 group-hover:-rotate-6`}
                >
                  {item.emoji}
                </span>
                <div>
                  <h3 className="font-display text-xl font-extrabold">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-charcoal/80">
                    {item.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
