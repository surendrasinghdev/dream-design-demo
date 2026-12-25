"use client";

import { useState } from "react";
import { work } from "@/lib/services";
import { img } from "@/lib/site";

const types = ["All", ...new Set(work.map((w) => w.type))];

export function WorkTile({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <li className={`relative aspect-[4/3] overflow-hidden rounded-xl ${className}`}>
      <img src={img(src)} width={1000} height={750} alt={alt} loading="lazy" className="size-full object-cover transition-transform duration-500 hover:scale-105" />
      <div className="photo-fade pointer-events-none absolute inset-0" />
      <p aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 p-3 text-sm leading-snug font-medium sm:p-5 sm:text-base ${alt.length > 38 ? "max-sm:hidden" : ""}`}>{alt}</p>
    </li>
  );
}

export function WorkGrid() {
  const [type, setType] = useState("All");
  return (
    <>
      <div role="group" aria-label="Filter photos" className="wrap flex gap-2 overflow-x-auto py-6 lg:justify-center lg:py-10">
        {types.map((t) => (
          <button key={t} type="button" aria-pressed={t === type} onClick={() => setType(t)}
            className="min-h-11 shrink-0 cursor-pointer rounded-lg border border-forest-line px-5 text-base font-medium transition-colors hover:border-leaf aria-pressed:border-leaf aria-pressed:bg-leaf aria-pressed:text-forest-deep">{t}</button>
        ))}
      </div>
      <ul className="wrap grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
        {work.filter((w) => type === "All" || w.type === type).map((w) => <WorkTile key={w.src} src={w.src} alt={w.alt} />)}
      </ul>
    </>
  );
}
