import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Images, Maximize2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/portfolio-data";
import { Lightbox, MediaThumb, type LightboxState } from "./Lightbox";
import { Chip, Reveal, Section, SectionHeading } from "./primitives";

export function Projects() {
  const [lightbox, setLightbox] = useState<LightboxState>(null);

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Selected work"
        title="Featured Projects"
        description="Two analytics projects built end to end, shown with the actual dashboards."
      />
      <div className="grid gap-10">
        {projects.map((project) => {
          const cover = project.gallery[0];
          return (
            <Reveal key={project.slug}>
              <article className="glass glass-hover grid gap-6 rounded-3xl p-4 sm:p-6 lg:grid-cols-[1.25fr_1fr] lg:gap-10 lg:p-8">
                <div className="relative self-start">
                  {cover ? (
                    <MediaThumb
                      media={cover}
                      label="View dashboard"
                      onOpen={() => setLightbox({ items: project.gallery, index: 0 })}
                      className="border border-border"
                    />
                  ) : null}
                  {project.gallery.length > 1 ? (
                    <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-background/85 px-3 py-1 text-xs font-medium">
                      <Images className="size-3.5 text-cyan" /> {project.gallery.length} dashboard views
                    </span>
                  ) : null}
                </div>
                <div className="flex min-w-0 flex-col">
                  <p className="font-mono text-xs tracking-[0.25em] text-cyan">PROJECT {project.number}</p>
                  <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{project.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                  <ul className="mt-5 grid gap-2 text-sm">
                    {project.tasks.map((task) => (
                      <li key={task} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cyan" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-3 lg:mt-auto lg:pt-7">
                    <Button asChild variant="hero" size="pill">
                      <Link to="/projects/$slug" params={{ slug: project.slug }}>
                        View Project <ArrowRight />
                      </Link>
                    </Button>
                    <Button
                      variant="glass"
                      size="pill"
                      onClick={() => setLightbox({ items: project.gallery, index: 0 })}
                    >
                      <Maximize2 /> View Dashboard
                    </Button>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
      <Lightbox state={lightbox} onChange={setLightbox} />
    </Section>
  );
}
