import { BrainCircuit, LineChart, Puzzle, Sprout, type LucideIcon } from "lucide-react";
import { strengths } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

const icons: LucideIcon[] = [BrainCircuit, Puzzle, Sprout, LineChart];

export function WhyMe() {
  return (
    <Section id="why-me" className="py-16 sm:py-20">
      <SectionHeading eyebrow="Strengths" title="Why Work With Me" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {strengths.map((s, i) => {
          const Icon = icons[i] ?? BrainCircuit;
          return (
            <Reveal key={s.title} delay={i * 0.07}>
              <div className="glass glass-hover h-full rounded-2xl p-6">
                <span className="mb-5 flex size-12 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
                  <Icon className="size-6" />
                </span>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
