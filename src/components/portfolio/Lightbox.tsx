import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Media } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

export type LightboxState = { items: Media[]; index: number } | null;

export function Lightbox({
  state,
  onChange,
}: {
  state: LightboxState;
  onChange: (next: LightboxState) => void;
}) {
  const items = state?.items ?? [];
  const index = state?.index ?? 0;
  const current = items[index];
  const many = items.length > 1;

  const step = (dir: number) => {
    if (!state) return;
    onChange({ items, index: (index + dir + items.length) % items.length });
  };

  useEffect(() => {
    if (!state || !many) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <Dialog open={state !== null} onOpenChange={(open) => !open && onChange(null)}>
      <DialogContent className="glass w-[96vw] max-w-6xl gap-3 rounded-2xl p-3 sm:p-5">
        {current ? (
          <>
            <div className="pr-8">
              <DialogTitle className="text-base sm:text-lg">{current.title}</DialogTitle>
              <DialogDescription className="text-xs">
                {many ? `Image ${index + 1} of ${items.length}` : "Full-size preview"}
              </DialogDescription>
            </div>
            <div className="relative overflow-hidden rounded-xl bg-white">
              <img
                key={current.src}
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                className="h-auto max-h-[78vh] w-full object-contain"
              />
              {many ? (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous image"
                    className="absolute left-2 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-background/85 text-foreground transition hover:bg-primary"
                  >
                    <ChevronLeft className="size-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next image"
                    className="absolute right-2 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-background/85 text-foreground transition hover:bg-primary"
                  >
                    <ChevronRight className="size-5" />
                  </button>
                </>
              ) : null}
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

export function MediaThumb({
  media,
  onOpen,
  className,
  imgClassName,
  eager = false,
  label = "View full size",
}: {
  media: Media;
  onOpen: () => void;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${label}: ${media.title}`}
      className={cn(
        "group/thumb relative block w-full cursor-pointer overflow-hidden rounded-xl bg-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-cyan",
        className,
      )}
    >
      <img
        src={media.src}
        alt={media.alt}
        width={media.width}
        height={media.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cn(
          "h-full w-full object-contain transition-transform duration-500 group-hover/thumb:scale-[1.02]",
          imgClassName,
        )}
      />
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-background/55 opacity-0 transition-opacity duration-300 group-hover/thumb:opacity-100 group-focus-visible/thumb:opacity-100">
        <span className="flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          <Maximize2 className="size-4" /> {label}
        </span>
      </span>
    </button>
  );
}
