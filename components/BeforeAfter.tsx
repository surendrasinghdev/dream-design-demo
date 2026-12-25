"use client";

import { useState } from "react";
import { img } from "@/lib/site";

export function BeforeAfter({ before, after }: { before: string; after: string }) {
  const [pos, setPos] = useState(50);
  const tag = "absolute top-3 rounded-md bg-forest-deep/85 px-3 py-1 text-sm font-semibold sm:top-5 sm:text-base";
  return (
    <div className="ba relative aspect-[4/3] overflow-hidden rounded-2xl select-none lg:aspect-[16/10]" style={{ "--pos": `${pos}%` } as React.CSSProperties}>
      <img src={img(after)} width={1200} height={800} alt="Sample after photo: finished basement bar with navy cabinets and white countertops" loading="lazy" className="absolute inset-0 size-full object-cover" />
      <img src={img(before)} width={1200} height={800} alt="Sample before photo: unfinished basement used for storage" loading="lazy"
        className="absolute inset-0 size-full object-cover" style={{ clipPath: "inset(0 calc(100% - var(--pos)) 0 0)" }} />
      <span className={`${tag} left-3 sm:left-5`}>Before (sample)</span>
      <span className={`${tag} right-3 sm:right-5`}>After (sample)</span>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)}
        aria-label="Show more of the before or after photo" aria-valuetext={`${pos}% before`}
        className="peer absolute inset-0 z-10 size-full cursor-ew-resize touch-pan-y opacity-0" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-(--pos) w-1 -translate-x-1/2 bg-leaf peer-focus-visible:bg-white">
        <span className="absolute top-1/2 left-1/2 flex size-13 -translate-1/2 items-center justify-center rounded-full bg-leaf text-forest-deep shadow-lg">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /></svg>
        </span>
      </span>
    </div>
  );
}
