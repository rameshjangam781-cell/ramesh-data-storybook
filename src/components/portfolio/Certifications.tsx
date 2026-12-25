import { Award, Eye, Medal } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { certificates } from "@/lib/portfolio-data";
import { Lightbox, MediaThumb, type LightboxState } from "./Lightbox";
import { Reveal, Section, SectionHeading } from "./primitives";

export function Certifications() {
  const [lightbox, setLightbox] = useState<LightboxState>(null);

  return (
    <Section id="certifications">
      <SectionHeading
        eyebrow="Credentials"
        title="Certifications & Achievements"
        description="Original certificates. Select any card to view it at full size."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert, i) => {
          const cover = cert.images[0];
          const open = () => setLightbox({ items: cert.images, index: 0 });
          return (
            <Reveal key={cert.id} delay={(i % 3) * 0.07}>
              <article className="glass glass-hover flex h-full flex-col rounded-2xl p-4">
                <div className="relative">
                  {cover ? (
                    <MediaThumb
                      media={cover}
                      onOpen={open}
                      label="View certificate"
                      className="aspect-[4/3] border border-border p-2"
                    />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col px-1 pt-5">
                  {cert.gold ? (
                    <span className="mb-3 flex w-fit items-center gap-1.5 rounded-full bg-gold px-3 py-1 text-xs font-bold text-background">
                      <Medal className="size-3.5" /> GOLD CATEGORY
                    </span>
                  ) : null}
                  <h3 className="text-lg font-semibold leading-snug">{cert.title}</h3>
                  <p className="mt-1 flex items-start gap-1.5 text-sm text-cyan">
                    <Award className="mt-0.5 size-4 shrink-0" /> {cert.organization}
                  </p>
                  <dl className="mt-4 grid gap-1.5 text-sm">
                    {cert.details.map((d) => (
                      <div key={d.label} className="flex justify-between gap-4 border-b border-border/50 pb-1.5">
                        <dt className="text-muted-foreground">{d.label}</dt>
                        <dd className={d.label === "Category" || d.label === "Score" ? "font-bold text-gold" : "text-right font-medium"}>
                          {d.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <Button variant="glass" size="pill" className="mt-5 w-full sm:mt-auto" onClick={open}>
                    <Eye /> View Certificate
                  </Button>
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
