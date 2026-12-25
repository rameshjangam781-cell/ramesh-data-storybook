import { Award, BriefcaseBusiness, CalendarDays, Cpu, GraduationCap, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { certificates, education, experience } from "@/lib/portfolio-data";
import { Lightbox, type LightboxState } from "./Lightbox";
import { Chip, Reveal, Section, SectionHeading } from "./primitives";

const expIcons: LucideIcon[] = [BriefcaseBusiness, GraduationCap, Cpu];

function Timeline({ children }: { children: React.ReactNode }) {
  return (
    <ol className="relative grid gap-8 before:absolute before:bottom-2 before:left-5 before:top-2 before:w-px before:bg-linear-to-b before:from-cyan before:via-primary before:to-violet/20">
      {children}
    </ol>
  );
}

function TimelineItem({ icon: Icon, children, delay }: { icon: LucideIcon; children: React.ReactNode; delay: number }) {
  return (
    <li className="relative pl-16">
      <span className="absolute left-0 top-1 flex size-10 items-center justify-center rounded-full border border-cyan/50 bg-surface text-cyan shadow-glow">
        <Icon className="size-5" />
      </span>
      <Reveal delay={delay}>
        <div className="glass glass-hover rounded-2xl p-6">{children}</div>
      </Reveal>
    </li>
  );
}

export function Experience() {
  const [lightbox, setLightbox] = useState<LightboxState>(null);

  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Journey"
        title="Experience & Professional Training"
        description="Internships and structured training that built my practical analytics foundation."
      />
      <Timeline>
        {experience.map((entry, i) => {
          const cert = certificates.find((c) => c.id === entry.certificateId);
          return (
            <TimelineItem key={entry.title} icon={expIcons[i] ?? BriefcaseBusiness} delay={i * 0.08}>
              <div className="flex flex-wrap items-center gap-3">
                <Chip className="border-cyan/40 bg-cyan/10 text-cyan">{entry.type}</Chip>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <CalendarDays className="size-3.5" /> {entry.duration}
                </span>
              </div>
              <h3 className="mt-3 text-xl font-semibold">{entry.title}</h3>
              <p className="text-sm font-medium text-cyan">{entry.organization}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{entry.description}</p>
              {cert ? (
                <Button
                  variant="glass"
                  size="pill"
                  className="mt-5"
                  onClick={() => setLightbox({ items: cert.images, index: 0 })}
                >
                  <Award /> View Certificate
                </Button>
              ) : null}
            </TimelineItem>
          );
        })}
      </Timeline>
      <Lightbox state={lightbox} onChange={setLightbox} />
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education">
      <SectionHeading eyebrow="Academics" title="Education" />
      <Timeline>
        {education.map((item, i) => (
          <TimelineItem key={item.degree} icon={GraduationCap} delay={i * 0.08}>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <CalendarDays className="size-3.5" /> {item.duration}
            </span>
            <h3 className="mt-2 text-xl font-semibold">{item.degree}</h3>
            <p className="mt-1 text-sm font-medium text-cyan">{item.branch}</p>
            <p className="mt-2 text-sm text-muted-foreground">{item.college}</p>
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}
