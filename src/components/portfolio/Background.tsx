const particles = [
  { l: 6, t: 14, s: 3, d: 0 }, { l: 14, t: 62, s: 2, d: 2 }, { l: 22, t: 30, s: 4, d: 4 },
  { l: 31, t: 78, s: 2, d: 1 }, { l: 39, t: 18, s: 3, d: 6 }, { l: 47, t: 52, s: 2, d: 3 },
  { l: 55, t: 86, s: 3, d: 5 }, { l: 63, t: 24, s: 2, d: 7 }, { l: 71, t: 66, s: 4, d: 2 },
  { l: 79, t: 12, s: 2, d: 8 }, { l: 87, t: 44, s: 3, d: 1 }, { l: 94, t: 80, s: 2, d: 5 },
  { l: 10, t: 90, s: 2, d: 9 }, { l: 68, t: 94, s: 3, d: 4 }, { l: 50, t: 8, s: 2, d: 10 },
];

/** Fixed, decorative backdrop: aurora lighting, animated grid and drifting data particles. */
export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="absolute -left-40 -top-40 size-[38rem] rounded-full bg-primary/20 blur-[130px] animate-aurora" />
      <div className="absolute -right-40 top-1/3 size-[32rem] rounded-full bg-violet/15 blur-[130px] animate-aurora" />
      <div className="absolute bottom-0 left-1/3 size-[28rem] rounded-full bg-cyan/10 blur-[130px] animate-aurora" />
      <div className="absolute inset-0 bg-grid" />
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-cyan animate-drift"
          style={{
            left: `${p.l}%`,
            top: `${p.t}%`,
            width: p.s,
            height: p.s,
            animationDelay: `${p.d}s`,
            boxShadow: "0 0 10px var(--cyan)",
          }}
        />
      ))}
    </div>
  );
}
