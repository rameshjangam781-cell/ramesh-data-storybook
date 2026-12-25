import { Briefcase, GraduationCap, MapPin, Target } from "lucide-react";
import { certificates, projects } from "@/lib/portfolio-data";
import { Counter, Reveal, Section, SectionHeading } from "./primitives";

const info = [
  { icon: MapPin, label: "Location", value: "Bengaluru, Karnataka, India" },
  { icon: GraduationCap, label: "Qualification", value: "B.Tech, Electronics and Communication Engineering" },
  { icon: Target, label: "Specialization", value: "Data Analytics" },
  { icon: Briefcase, label: "Career Interest", value: "Data Analyst Opportunities" },
];

const stats = [
  { value: projects.length, suffix: "", label: "Featured analytics projects" },
  { value: certificates.length, suffix: "", label: "Certificates earned" },
  { value: 2, suffix: "", label: "Internships completed" },
  { value: 84, suffix: "%", label: "NASSCOM assessment score (Gold)" },
];

export function About() {
  return (
    <Section id="about">
      <SectionHeading eyebrow="Who I am" title="About Me" />
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground">
          <p>
            I am <span className="font-semibold text-foreground">Jangam Ramesh</span>, a Data Analyst
            based in Bengaluru, Karnataka, India. I graduated in Electronics and Communication
            Engineering and developed a strong interest in data analytics, business intelligence, and
            data-driven problem-solving.
          </p>
          <p>
            I have practical knowledge of SQL, Microsoft Excel, Power BI, Tableau, and Python.
            Through my analytics training and projects, I have gained experience in data cleaning,
            data transformation, exploratory data analysis, SQL querying, data modeling, KPI
            reporting, and interactive dashboard development.
          </p>
          <p>
            I enjoy exploring datasets, identifying patterns, understanding business performance, and
            communicating findings through meaningful visualizations.
          </p>
          <p>
            I am actively looking for opportunities where I can apply my analytical skills, learn
            from experienced professionals, and contribute to data-driven business decisions.
          </p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {info.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.08}>
              <div className="glass glass-hover h-full rounded-2xl p-5">
                <span className="mb-4 flex size-10 items-center justify-center rounded-lg bg-primary/15 text-cyan">
                  <item.icon className="size-5" />
                </span>
                <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{item.label}</p>
                <p className="mt-1.5 text-sm font-semibold leading-snug">{item.value}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <Reveal className="mt-12">
        <dl className="glass grid grid-cols-2 divide-border rounded-2xl md:grid-cols-4 md:divide-x">
          {stats.map((s) => (
            <div key={s.label} className="p-6 text-center">
              <dd className="font-display text-4xl font-bold text-gradient sm:text-5xl">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
              <dt className="mt-2 text-xs text-muted-foreground sm:text-sm">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
