"use client";

import { useState } from "react";
import { reviews, site } from "@/lib/site";
import { Icon } from "./Icon";
import { Stars } from "./Stars";

export function Reviews() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((i + d + reviews.length) % reviews.length);
  const arrow = "flex size-13 cursor-pointer items-center justify-center rounded-lg border-2 border-leaf-dark text-leaf-dark transition-colors hover:bg-leaf-dark hover:text-white";
  return (
    <section id="reviews" className="on-light section bg-white text-ink">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2><span className="eyebrow block text-leaf-dark">What our</span><span className="title block">Customers say</span></h2>
          <a href={site.google} target="_blank" rel="noreferrer" className="btn bg-leaf-dark text-white hover:bg-forest">Read all reviews on Google</a>
        </div>
        <div className="mt-7 grid overflow-hidden rounded-2xl shadow-[0_12px_40px_rgb(22_36_21/0.14)] lg:grid-cols-[22rem_1fr]">
          <div className="flex items-center gap-x-4 bg-forest px-6 py-4 text-white lg:flex-col lg:items-start lg:justify-center lg:p-12">
            <p className="text-4xl font-light lg:text-7xl">4.5</p>
            <Stars rating={4.5} className="h-5 lg:mt-3 lg:h-7" />
            <p className="text-base leading-tight lg:mt-4">from 20 Google reviews</p>
          </div>
          <div className="grid p-6 lg:p-14" aria-live="polite">
            {reviews.map((r, n) => (
              <figure key={r.name} className={`col-start-1 row-start-1 flex flex-col transition-[opacity,translate] duration-400 lg:justify-center ${n === i ? "" : "invisible translate-x-6 opacity-0"}`}>
                <Stars className="h-5 self-start" />
                <blockquote className="mt-4 text-lg leading-relaxed font-light lg:text-[1.625rem]">“{r.text}”</blockquote>
                <figcaption className="mt-4 lg:mt-6">
                  <span className="block text-lg font-semibold">{r.name}</span>
                  <span className="text-muted">{r.source} review{r.job && `, ${r.job.toLowerCase()}`}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="mt-6 flex items-center justify-end gap-3">
          <span className="mr-2 text-muted">{i + 1} of {reviews.length}</span>
          <button type="button" className={arrow} aria-label="Previous review" onClick={() => go(-1)}><Icon name="left" /></button>
          <button type="button" className={arrow} aria-label="Next review" onClick={() => go(1)}><Icon name="right" /></button>
        </div>
      </div>
    </section>
  );
}
