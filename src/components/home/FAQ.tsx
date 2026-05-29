import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { PlusMinus } from "../ui/Icons";

const faqs = [
  {
    q: "Is Mellow a mental health app?",
    a: "No. Mellow is a personal reflection and productivity tracker. It does not diagnose, treat, or replace professional support.",
  },
  {
    q: "Do I need to track everything every day?",
    a: "No. Mellow is built around short, flexible check-ins.",
  },
  {
    q: "Can I use it for studying or work?",
    a: "Yes. Mellow can help you notice how energy, focus, sleep, and habits connect.",
  },
  {
    q: "Is my data public?",
    a: "No. Mellow is designed around private personal tracking.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section bg-dots">
      <div className="container-mellow">
        <SectionHeading eyebrow="FAQ" title="Questions, gently answered." />

        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 0.05} as="div">
                <div
                  className={`card overflow-hidden transition-colors ${
                    isOpen ? "bg-saffron" : "bg-paper"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="font-display text-lg font-bold sm:text-xl">
                      {item.q}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-paper transition-transform duration-300 ${
                        isOpen ? "rotate-45 bg-accent" : ""
                      }`}
                    >
                      <PlusMinus className="h-5 w-5" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 leading-relaxed text-charcoal/85 sm:px-6">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
