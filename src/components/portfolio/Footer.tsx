import { Link } from "@tanstack/react-router";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/portfolio-data";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  const cls =
    "flex size-11 items-center justify-center rounded-full glass text-foreground transition hover:-translate-y-0.5 hover:border-cyan/60 hover:text-cyan";
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className={cls}>
        <Linkedin className="size-5" />
      </a>
      {profile.github ? (
        <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className={cls}>
          <Github className="size-5" />
        </a>
      ) : null}
      <a href={`mailto:${profile.email}`} aria-label="Send an email" className={cls}>
        <Mail className="size-5" />
      </a>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface/60 backdrop-blur-xl">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="font-display text-xl font-bold tracking-wide">JANGAM RAMESH</p>
          <p className="mt-1 text-sm text-muted-foreground">Data Analyst | Bengaluru, India</p>
          <nav aria-label="Footer" className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {links.map((l) => (
              <Link key={l.id} to="/" hash={l.id} className="text-muted-foreground transition-colors hover:text-cyan">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <SocialLinks />
      </div>
      <div className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
        © 2026 Jangam Ramesh. All Rights Reserved.
      </div>
    </footer>
  );
}
