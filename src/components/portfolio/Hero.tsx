import { Link } from "@tanstack/react-router";
import { ArrowRight, Database, Mail, Pause, Play, User } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { profile, typedRoles } from "@/lib/portfolio-data";
import { SocialLinks } from "./Footer";
import { ResumeButton } from "./ResumeButton";

function TypedRole() {
  const first = typedRoles[0] ?? "";
  const [text, setText] = useState(first);
  const [roleIndex, setRoleIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const full = typedRoles[roleIndex] ?? "";
    let delay = deleting ? 45 : 90;
    if (!deleting && text === full) delay = 1800;
    const t = window.setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % typedRoles.length);
      } else setText(deleting ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1));
    }, delay);
    return () => window.clearTimeout(t);
  }, [text, deleting, roleIndex, paused, reduced]);

  return (
    <div className="flex items-center gap-3">
      <p className="font-mono text-lg text-cyan sm:text-xl" aria-live="off">
        <span className="text-muted-foreground">&gt; </span>
        {text}
        <span className="ml-0.5 inline-block h-5 w-0.5 translate-y-0.5 bg-cyan animate-blink" aria-hidden />
      </p>
      {!reduced ? (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume typing animation" : "Pause typing animation"}
          className="flex size-7 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground transition hover:text-cyan"
        >
          {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
        </button>
      ) : null}
    </div>
  );
}

function DataIllustration() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[30rem]" aria-hidden>
      {/* orbit rings + connected nodes */}
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="hero-line" x1="0" x2="1">
            <stop offset="0" stopColor="var(--cyan)" />
            <stop offset="1" stopColor="var(--violet)" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="182" fill="none" stroke="var(--primary)" strokeOpacity="0.18" strokeDasharray="3 9" />
        <circle cx="200" cy="200" r="136" fill="none" stroke="var(--cyan)" strokeOpacity="0.22" />
        <g stroke="url(#hero-line)" strokeOpacity="0.5" strokeWidth="1">
          <path d="M200 200 L62 96 M200 200 L340 84 M200 200 L352 300 M200 200 L70 318 M62 96 L340 84 M352 300 L70 318" />
        </g>
        {[
          [62, 96], [340, 84], [352, 300], [70, 318], [200, 18], [382, 200], [18, 200],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="4" fill="var(--cyan)">
            <animate attributeName="opacity" values="0.3;1;0.3" dur={`${3 + i * 0.6}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>

      {/* profile placeholder */}
      <div className="absolute left-1/2 top-1/2 size-[42%] -translate-x-1/2 -translate-y-1/2">
        <div className="relative size-full rounded-full bg-gradient-primary p-[3px] shadow-glow">
          <div className="flex size-full flex-col items-center justify-center overflow-hidden rounded-full bg-surface text-center">
            {profile.photo ? (
              <img src={profile.photo} alt="Jangam Ramesh" className="size-full object-cover" />
            ) : (
              <>
                <User className="size-10 text-cyan/80" />
                <span className="mt-1 font-display text-2xl font-bold">JR</span>
                <span className="px-3 font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
                  Profile photo
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* floating line chart */}
      <div className="glass absolute right-0 top-[6%] w-[44%] rounded-xl p-3 animate-float">
        <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Trend</p>
        <svg viewBox="0 0 120 50" className="w-full">
          <path d="M2 40 L22 30 L42 34 L62 18 L82 22 L118 6" fill="none" stroke="url(#hero-line)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2 40 L22 30 L42 34 L62 18 L82 22 L118 6 L118 50 L2 50 Z" fill="var(--cyan)" opacity="0.08" />
        </svg>
      </div>

      {/* floating bar chart */}
      <div className="glass absolute bottom-[8%] left-0 w-[40%] rounded-xl p-3 animate-float-slow">
        <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">KPI</p>
        <div className="flex h-14 items-end gap-1.5">
          {[40, 65, 50, 85, 70, 100].map((h, i) => (
            <span key={i} className="flex-1 rounded-t bg-gradient-primary" style={{ height: `${h}%`, opacity: 0.55 + i * 0.09 }} />
          ))}
        </div>
      </div>

      {/* floating query card */}
      <div className="glass absolute bottom-[2%] right-[2%] w-[46%] rounded-xl p-3 font-mono text-[10px] leading-relaxed animate-float">
        <p className="mb-1 flex items-center gap-1.5 text-cyan">
          <Database className="size-3" /> query.sql
        </p>
        <p><span className="text-violet">SELECT</span> region,</p>
        <p className="pl-3"><span className="text-violet">SUM</span>(sales)</p>
        <p><span className="text-violet">GROUP BY</span> region;</p>
      </div>

      {/* floating donut */}
      <div className="glass absolute left-[2%] top-[8%] flex items-center gap-2 rounded-xl p-3 animate-float-slow">
        <svg viewBox="0 0 36 36" className="size-10 -rotate-90">
          <circle cx="18" cy="18" r="14" fill="none" stroke="var(--muted)" strokeWidth="5" />
          <circle cx="18" cy="18" r="14" fill="none" stroke="var(--cyan)" strokeWidth="5" strokeDasharray="58 88" strokeLinecap="round" />
          <circle cx="18" cy="18" r="14" fill="none" stroke="var(--violet)" strokeWidth="5" strokeDasharray="20 88" strokeDashoffset="-62" strokeLinecap="round" />
        </svg>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Insights</span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center pb-16 pt-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="min-w-0 animate-in fade-in slide-in-from-bottom-6 duration-700">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5 text-xs font-medium text-cyan">
            <span className="size-2 rounded-full bg-cyan shadow-[0_0_8px_var(--cyan)]" />
            Open to Data Analyst opportunities
          </p>
          <p className="text-lg text-muted-foreground">Hello, I'm</p>
          <h1 className="mt-2 text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            <span className="text-gradient">JANGAM RAMESH</span>
          </h1>
          <p className="mt-5 font-display text-xl font-medium text-foreground/90 sm:text-2xl">
            Data Analyst | Turning Data into Meaningful Insights
          </p>
          <div className="mt-4">
            <TypedRole />
          </div>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            I am a detail-oriented Data Analyst with a strong foundation in SQL, Power BI, Tableau,
            Advanced Excel, and Python. I enjoy transforming raw data into meaningful insights
            through data cleaning, analysis, visualization, and interactive dashboard development. I
            am passionate about solving business problems using data and continuously improving my
            analytical and technical skills.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="xl">
              <Link to="/" hash="projects">
                Explore My Projects <ArrowRight />
              </Link>
            </Button>
            <ResumeButton variant="glass" size="xl" />
            <Button asChild variant="glass" size="xl">
              <Link to="/" hash="contact">
                <Mail /> Contact Me
              </Link>
            </Button>
          </div>
          <SocialLinks className="mt-8" />
        </div>

        <div className="animate-in fade-in zoom-in-95 duration-1000">
          <DataIllustration />
        </div>
      </div>
    </section>
  );
}
