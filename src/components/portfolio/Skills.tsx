import {
  BarChart3, Binary, BrainCircuit, Brush, Calculator, Code2, Database, FileSpreadsheet, Filter,
  Gauge, LayoutDashboard, LineChart, Network, PieChart, Search, Server, Shuffle, Sigma, Table2,
  Workflow, type LucideIcon,
} from "lucide-react";
import { skillCategories, skillDetails } from "@/lib/portfolio-data";
import { Reveal, Section, SectionHeading } from "./primitives";

const icons: Record<string, LucideIcon> = {
  "Microsoft Excel": FileSpreadsheet,
  Excel: FileSpreadsheet,
  "Power BI": BarChart3,
  Tableau: PieChart,
  "Power Query": Workflow,
  "Power Pivot": Table2,
  SQL: Database,
  MySQL: Server,
  Python: Code2,
  Pandas: Table2,
  NumPy: Binary,
  Matplotlib: LineChart,
  "Data Cleaning": Filter,
  "Data Transformation": Shuffle,
  "Exploratory Data Analysis": Search,
  "Data Visualization": Brush,
  "Dashboard Development": LayoutDashboard,
  "KPI Reporting": Gauge,
  "Data Modeling": Network,
  "Statistical Analysis": Sigma,
};

const categoryIcons: LucideIcon[] = [BarChart3, Database, Code2, BrainCircuit];

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Toolbox"
        title="Technical Skills"
        description="The tools and techniques I use to clean, model, analyze and present data."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {skillCategories.map((cat, i) => {
          const CatIcon = categoryIcons[i] ?? Calculator;
          return (
            <Reveal key={cat.title} delay={i * 0.06}>
              <div className="glass glass-hover h-full rounded-2xl p-6">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-gradient-primary text-primary-foreground">
                    <CatIcon className="size-5" />
                  </span>
                  <h3 className="text-lg font-semibold">{cat.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill) => {
                    const Icon = icons[skill] ?? Calculator;
                    return (
                      <li
                        key={skill}
                        className="flex items-center gap-2 rounded-xl border border-border bg-surface/70 px-3 py-2 text-sm transition-colors hover:border-cyan/60 hover:text-cyan"
                      >
                        <Icon className="size-4 shrink-0 text-cyan" />
                        {skill}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mb-6 mt-14">
        <h3 className="text-xl font-semibold">Skill Details</h3>
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillDetails.map((detail, i) => {
          const Icon = icons[detail.name] ?? Calculator;
          return (
            <Reveal key={detail.name} delay={i * 0.05}>
              <div className="glass glass-hover h-full rounded-2xl p-6">
                <div className="mb-4 flex items-center gap-3">
                  <Icon className="size-6 text-cyan" />
                  <h4 className="text-lg font-semibold">{detail.name}</h4>
                </div>
                <ul className="grid gap-2 text-sm text-muted-foreground">
                  {detail.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
