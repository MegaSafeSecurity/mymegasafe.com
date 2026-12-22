"use client";
import * as React from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

export interface FerrisWheelItem { src: string; alt: string; title: string; discipline?: string }

export function FerrisWheelGallery({ items, autoplay = false, interval = 3200 }: { items: FerrisWheelItem[]; autoplay?: boolean; interval?: number }) {
  const total = items.length;
  const slot = 360 / total;
  const [turn, setTurn] = React.useState(0); // unbounded, so the wheel takes the short way round
  const [paused, setPaused] = React.useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const startX = React.useRef<number | null>(null);
  const active = ((turn % total) + total) % total;
  const angle = turn * slot;
  const move = (step: number) => { setPaused(true); setTurn((t) => t + step); };
  const go = (index: number) => {
    let step = (index - active + total) % total;
    if (step > total / 2) step -= total;
    move(step);
  };
  React.useEffect(() => {
    if (!autoplay || paused) return;
    const timer = window.setInterval(() => setTurn((t) => t + 1), interval);
    return () => window.clearInterval(timer);
  }, [autoplay, paused, interval]);
  if (!total) return null;
  const spin = "transition-transform duration-700 ease-out motion-reduce:transition-none";
  const round = "flex size-10 items-center justify-center rounded-full border border-solid border-slate-300 bg-white cursor-pointer";
  const item = items[active];

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Ferris wheel image gallery" className="grid items-center gap-10 md:grid-cols-[1.3fr_1fr]"
      onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }}>
      <div className="relative mx-auto aspect-square w-full max-w-[480px] touch-pan-y select-none"
        onPointerDown={(e) => { startX.current = e.clientX; }}
        onPointerUp={(e) => { const d = e.clientX - (startX.current ?? e.clientX); startX.current = null; if (Math.abs(d) > 30) move(d < 0 ? 1 : -1); }}>
        <div className={`absolute inset-[16%] rounded-full border-2 border-solid border-[#D4AF37] ${spin}`} style={{ transform: `rotate(${-angle}deg)` }}>
          {items.map((it, i) => {
            const rad = (i * slot * Math.PI) / 180;
            return (
              <div key={it.src} className="absolute size-0" style={{ left: `${50 + Math.sin(rad) * 50}%`, top: `${50 - Math.cos(rad) * 50}%` }}>
                <div className={`size-0 ${spin}`} style={{ transform: `rotate(${angle}deg)` }}>
                  <button type="button" data-gondola={i} aria-label={`View ${it.title}`} aria-current={i === active} onClick={() => go(i)}
                    className={`absolute h-16 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer overflow-hidden rounded-lg border-2 border-solid bg-white p-0 md:h-20 md:w-24 ${i === active ? "border-[#D4AF37] ring-4 ring-[#D4AF37]/30" : "border-slate-200"}`}>
                    <img src={it.src} alt="" draggable={false} className="size-full object-cover" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="min-w-0">
        <img data-current src={item.src} alt={item.alt} className="h-72 w-full rounded-xl bg-slate-100 object-contain" />
        <h3 className="mb-1 mt-4 text-xl">{item.title}</h3>
        <p className="text-sm text-slate-600">{item.discipline}</p>
        <div className="flex items-center gap-2">
          <button type="button" className={round} aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft className="size-4" /></button>
          <button type="button" className={round} aria-label="Next image" onClick={() => move(1)}><ArrowRight className="size-4" /></button>
          {autoplay && <button type="button" className={round} aria-label={paused ? "Resume rotation" : "Pause rotation"} onClick={() => setPaused(!paused)}>{paused ? <Play className="size-4" /> : <Pause className="size-4" />}</button>}
          <span className="ml-auto text-sm tabular-nums">{active + 1} / {total}</span>
        </div>
      </div>
    </div>
  );
}
export default FerrisWheelGallery;
