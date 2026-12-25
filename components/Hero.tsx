"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { slides } from "@/lib/services";
import { img } from "@/lib/site";
import { Icon } from "./Icon";

const SECONDS = 4;

export function Hero() {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hold, setHold] = useState(false);
  // Later slides load after the first one, so the page opens fast.
  const [ready, setReady] = useState(false);
  const startX = useRef<number | null>(null);
  const go = (n: number) => { setReady(true); setAt((n + slides.length) % slides.length); };

  useEffect(() => {
    setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    const t = setTimeout(() => setReady(true), 2500);
    return () => clearTimeout(t);
  }, []);
  const running = playing && !hold;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => go(at + 1), SECONDS * 1000);
    return () => clearTimeout(t);
  }, [at, running]);

  const square = "flex size-14 cursor-pointer items-center justify-center transition-colors";
  return (
    <section aria-roledescription="carousel" aria-label="Our services in photos" className="relative h-[calc(100svh-10.75rem)] max-h-[44rem] min-h-[29rem] overflow-hidden bg-forest lg:max-h-none lg:h-[min(44rem,calc(100svh-7rem))] lg:min-h-[36rem]"
      onFocus={(e) => setHold(e.target.matches(":focus-visible"))} onBlur={() => setHold(false)}
      onTouchCancel={() => { startX.current = null; setHold(false); }}
      onTouchStart={(e) => { setHold(true); startX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        setHold(false);
        const d = e.changedTouches[0].clientX - (startX.current ?? 0);
        if (startX.current !== null && Math.abs(d) > 45) go(at + (d < 0 ? 1 : -1));
        startX.current = null;
      }}>
      <div className="absolute inset-x-0 top-0 bottom-[34%] lg:bottom-0">
        {slides.map((s, n) => (n === 0 || ready) && (
          <picture key={s.photo}>
            <source media="(max-width: 639px)" srcSet={img(`${s.photo}-phone`)} />
            <img src={img(s.photo)} srcSet={`${img(`${s.photo}-m`)} 1400w, ${img(s.photo)} 2400w`} sizes="100vw" width={2400} height={1200}
              alt={n === at ? s.alt : ""} aria-hidden={n !== at} fetchPriority={n === 0 ? "high" : "low"}
              className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${n === at ? "opacity-100" : "opacity-0"}`} />
          </picture>
        ))}
        <div className="absolute inset-0 bg-linear-to-t from-forest from-3% via-forest/80 via-28% to-transparent to-55% lg:hidden" />
        <div className="absolute inset-0 hidden bg-linear-to-r from-forest from-25% via-forest/75 via-40% to-transparent to-62% lg:block" />
      </div>

      <div className="wrap relative grid h-full items-end pb-16 lg:items-center lg:pb-16">
        {slides.map((s, n) => {
          const H = n === 0 ? "h1" : "h2";
          return (
            <div key={s.photo} aria-hidden={n !== at} className={`col-start-1 row-start-1 max-w-[34rem] transition-[opacity,translate] duration-500 ${n === at ? "" : "invisible translate-y-4 opacity-0"}`}>
              <p className="eyebrow text-leaf-bright">{s.label}</p>
              <H className="mt-2 text-[2.125rem] leading-[1.12] font-light lg:mt-3 lg:text-[3.75rem]">{s.title}</H>
              <p className="mt-5 text-xl font-light max-lg:hidden">{s.text}</p>
              <Link href={s.href} className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-leaf-bright lg:hidden">See {s.label.toLowerCase()}<Icon name="right" className="size-5" /></Link>
              <div className="mt-8 hidden gap-3 lg:flex">
                <Link href="/contact/" className="btn-leaf">Get a quote</Link>
                <Link href={s.href} className="btn-line">See {s.label.toLowerCase()}</Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute inset-x-0 bottom-0 flex h-14 items-center justify-between pl-6 lg:hidden">
        <div className="flex">
          {slides.map((s, n) => (
            <button key={s.photo} type="button" onClick={() => go(n)} aria-label={`Show ${s.label}`} aria-current={n === at} className="flex h-12 cursor-pointer items-center pr-2">
              <span className={`h-1 overflow-hidden rounded-full transition-[width] duration-300 ${n === at ? "w-12 bg-white/30" : "w-6 bg-white/45"}`}>
                {n === at && <span key={`${at}${running}`} className={`block h-full bg-leaf-bright ${running ? "slide-bar" : ""}`} style={{ animationDuration: `${SECONDS}s` }} />}
              </span>
            </button>
          ))}
        </div>
        <div className="flex">
          <button type="button" aria-label={playing ? "Pause slides" : "Play slides"} onClick={() => setPlaying(!playing)} className="flex size-12 cursor-pointer items-center justify-center self-center text-sage"><Icon name={playing ? "pause" : "play"} /></button>
          <button type="button" aria-label="Previous slide" onClick={() => go(at - 1)} className={`${square} rounded-tl-xl bg-forest-deep text-white`}><Icon name="left" /></button>
          <button type="button" aria-label="Next slide" onClick={() => go(at + 1)} className={`${square} bg-leaf text-forest-deep`}><Icon name="right" /></button>
        </div>
      </div>

      <div className="absolute right-0 bottom-0 hidden items-stretch overflow-hidden rounded-tl-2xl bg-forest-deep lg:flex">
        {slides.map((s, n) => (
          <button key={s.photo} type="button" onClick={() => go(n)} aria-label={`Show ${s.label}`} aria-current={n === at}
            className="group relative w-32 cursor-pointer text-left xl:w-36">
            <img src={img(`${s.photo}-thumb`)} width={240} height={120} alt="" loading="lazy" className={`h-14 w-full object-cover transition-opacity ${n === at ? "" : "opacity-55 group-hover:opacity-100"}`} />
            <span className={`block px-3 py-2 text-sm ${n === at ? "font-semibold" : "text-sage"}`}>{s.label}</span>
            <span className="absolute inset-x-0 top-14 h-1 bg-forest-line">
              {n === at && <span key={`${at}${running}`} className={`block h-full bg-leaf ${running ? "slide-bar" : ""}`} style={{ animationDuration: `${SECONDS}s` }} />}
            </span>
          </button>
        ))}
        <button type="button" aria-label={playing ? "Pause slides" : "Play slides"} onClick={() => setPlaying(!playing)} className="flex w-14 cursor-pointer items-center justify-center text-sage hover:text-white"><Icon name={playing ? "pause" : "play"} /></button>
        <button type="button" aria-label="Previous slide" onClick={() => go(at - 1)} className="flex w-16 cursor-pointer items-center justify-center bg-forest hover:bg-forest-line"><Icon name="left" className="size-6" /></button>
        <button type="button" aria-label="Next slide" onClick={() => go(at + 1)} className="flex w-20 cursor-pointer items-center justify-center bg-leaf text-forest-deep hover:bg-leaf-bright"><Icon name="right" className="size-7" /></button>
      </div>
    </section>
  );
}
