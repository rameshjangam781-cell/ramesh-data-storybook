import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, HelpCircle, Lightbulb, Mail, Maximize2 } from "lucide-react";
import { useState } from "react";
import { Background } from "@/components/portfolio/Background";
import { Footer } from "@/components/portfolio/Footer";
import { Lightbox, MediaThumb, type LightboxState } from "@/components/portfolio/Lightbox";
import { Navbar } from "@/components/portfolio/Navbar";
import { Chip, Reveal } from "@/components/portfolio/primitives";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/portfolio-data";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const p = loaderData?.project;
    if (!p) return { meta: [{ title: "Project | Jangam Ramesh" }, { name: "robots", content: "noindex" }] };
    const title = `${p.title} | Jangam Ramesh`;
    return {
      meta: [
        { title },
        { name: "description", content: p.description.slice(0, 158) },
        { property: "og:title", content: title },
        { property: "og:description", content: p.description.slice(0, 158) },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProjectPage,
  notFoundComponent: ProjectMissing,
  errorComponent: ProjectError,
});

function ProjectMissing() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-5 text-center">
      <h1 className="text-3xl font-bold">Project not found</h1>
      <Button asChild variant="hero" size="pill">
        <Link to="/" hash="projects">
          <ArrowLeft /> Back to projects
        </Link>
      </Button>
    </div>
  );
}

function ProjectError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-5 text-center">
      <h1 className="text-3xl font-bold">This project didn't load</h1>
      <Button asChild variant="hero" size="pill">
        <Link to="/" hash="projects">
          <ArrowLeft /> Back to projects
        </Link>
      </Button>
    </div>
  );
}

function Panel({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <Reveal className={className}>
      <section className="glass h-full rounded-2xl p-6 sm:p-7">
        <h2 className="mb-5 text-xl font-semibold">{title}</h2>
        {children}
      </section>
    </Reveal>
  );
}

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const [cover, ...rest] = project.gallery;

  return (
    <>
      <Background />
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-28 sm:px-8">
        <Link to="/" hash="projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-cyan">
          <ArrowLeft className="size-4" /> Back to all projects
        </Link>

        <header className="mt-6 max-w-3xl">
          <p className="font-mono text-xs tracking-[0.25em] text-cyan">PROJECT {project.number}</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">
            <span className="text-gradient">{project.title}</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </header>

        {cover ? (
          <div className="glass mt-10 rounded-3xl p-3 sm:p-5">
            <MediaThumb media={cover} eager label="View full screen" onOpen={() => setLightbox({ items: project.gallery, index: 0 })} />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
              <p className="text-sm text-muted-foreground">{cover.title}</p>
              <Button variant="glass" size="pill" onClick={() => setLightbox({ items: project.gallery, index: 0 })}>
                <Maximize2 /> Full-screen preview
              </Button>
            </div>
          </div>
        ) : null}

        {rest.length > 0 ? (
          <section className="mt-8" aria-label="Dashboard gallery">
            <h2 className="mb-4 text-xl font-semibold">Dashboard Gallery</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {rest.map((media, i) => (
                <figure key={media.src} className="glass rounded-2xl p-3">
                  <MediaThumb media={media} onOpen={() => setLightbox({ items: project.gallery, index: i + 1 })} />
                  <figcaption className="px-1 pt-3 text-sm text-muted-foreground">{media.title}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Panel title={project.workHeading}>
            <ul className="grid gap-2.5 text-sm">
              {project.work.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cyan" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Key Business Questions">
            <ul className="grid gap-3 text-sm">
              {project.questions.map((q) => (
                <li key={q} className="flex items-start gap-2.5">
                  <HelpCircle className="mt-0.5 size-4 shrink-0 text-violet" />
                  <span className="text-muted-foreground">{q}</span>
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Analytical Workflow" className="lg:col-span-2">
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {project.workflow.map((w, i) => (
                <li key={w.step} className="rounded-xl border border-border bg-surface/60 p-4">
                  <span className="font-mono text-xs text-cyan">STEP {String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-1.5 font-semibold">{w.step}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{w.detail}</p>
                </li>
              ))}
            </ol>
          </Panel>

          <Panel title="Dashboard KPIs">
            <div className="flex flex-wrap gap-2.5">
              {project.kpis.map((k) => (
                <span key={k} className="rounded-xl border border-cyan/30 bg-cyan/10 px-3.5 py-2 text-sm font-medium">
                  {k}
                </span>
              ))}
            </div>
          </Panel>

          <Panel title="Visualizations">
            <ul className="grid gap-2 text-sm text-muted-foreground">
              {project.visualizations.map((v) => (
                <li key={v} className="flex items-start gap-2.5">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" aria-hidden />
                  {v}
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Key Insights" className="lg:col-span-2">
            <ul className="grid gap-3 text-sm sm:grid-cols-2">
              {project.insights.map((insight) => (
                <li key={insight} className="flex items-start gap-3 rounded-xl border border-border bg-surface/60 p-4">
                  <Lightbulb className="mt-0.5 size-4 shrink-0 text-gold" />
                  <span>{insight}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-muted-foreground">{project.insightsNote}</p>
          </Panel>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild variant="hero" size="pill">
            <Link to="/" hash="contact">
              <Mail /> Discuss this project
            </Link>
          </Button>
          <Button asChild variant="glass" size="pill">
            <Link to="/" hash="projects">
              <ArrowLeft /> All projects
            </Link>
          </Button>
        </div>
      </main>
      <Footer />
      <Lightbox state={lightbox} onChange={setLightbox} />
    </>
  );
}
