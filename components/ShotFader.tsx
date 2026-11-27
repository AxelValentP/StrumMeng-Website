"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export type Shot = { src: string; alt: string; label?: string };

const SHOT_MS = 3500;

/**
 * An iPad frame around one or more app screenshots. With several shots it
 * cross-fades through them and shows labelled tabs to jump between them.
 */
export function ShotFader({ shots }: { shots: Shot[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const multi = shots.length > 1;

  useEffect(() => {
    if (!multi || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % shots.length), SHOT_MS);
    return () => clearTimeout(id);
  }, [index, paused, multi, shots.length]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="rounded-[1.6rem] border-[3px] border-ink bg-[#151515] p-2 shadow-[8px_8px_0_var(--color-ink)] sm:p-3">
        <div className="relative aspect-[1600/1186] overflow-hidden rounded-[1rem]">
          {shots.map((s, i) => (
            <Image
              key={s.src}
              src={s.src}
              alt={s.alt}
              fill
              sizes="(min-width: 1024px) 620px, 92vw"
              aria-hidden={i !== index}
              className={`object-cover transition-opacity duration-500 ${i === index ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
      </div>
      {multi && (
        <div className="mt-5 flex flex-wrap justify-center gap-2" role="group" aria-label="Screens">
          {shots.map((s, i) => (
            <button
              key={s.src}
              onClick={() => setIndex(i)}
              aria-pressed={i === index}
              className={`rounded-full border-2 px-3 py-1 font-mono text-xs transition-colors ${
                i === index ? "border-ink bg-amber text-ink" : "border-cream/20 text-cream/70 hover:border-cream/50 hover:text-cream"
              }`}
            >
              {s.label ?? `Screen ${i + 1}`}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
