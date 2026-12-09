"use client";

/*
 * The 81 dots of the hero map grid, drawn in the browser instead of shipped in
 * the HTML (they cost about 27 KB of HTML and render data). The grid keeps its
 * square size before they appear, so nothing shifts. Made-up "after" state:
 * strong near the practice, weaker at the far corners. Colours fade from
 * --from to --to on reveal (globals.css, .grid-dot).
 */
const RED = "#ff6b81";
const AMBER = "#ffb86b";
const GREEN = "#3ddc97";

const dots = Array.from({ length: 81 }, (_, i) => {
  const x = i % 9;
  const y = Math.floor(i / 9);
  const d = Math.hypot(x - 4, y - 4);
  const to = d <= 2.9 ? GREEN : d <= 4.3 ? ((x + y) % 3 === 0 ? AMBER : GREEN) : (x + y) % 2 === 0 ? AMBER : RED;
  const from = d <= 1.5 ? AMBER : RED;
  return { i, to, from, delay: 0.5 + d * 0.16 };
});

export function GridDots() {
  return (
    <div className="relative grid h-full grid-cols-9 place-items-center">
      {dots.map((g) => (
        <span key={g.i} className="grid-dot block h-[58%] w-[58%] rounded-full" style={{ "--to": g.to, "--from": g.from, "--dl": `${g.delay}s` } as React.CSSProperties} />
      ))}
    </div>
  );
}
