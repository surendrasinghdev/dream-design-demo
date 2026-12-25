"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/services";
import { img, nav, site } from "@/lib/site";
import { Icon } from "./Icon";

export function Header() {
  const path = usePathname();
  const panel = useRef<HTMLDialogElement>(null);
  const [sub, setSub] = useState(false);
  const [drop, setDrop] = useState(false);
  const close = () => { panel.current?.close(); setDrop(false); };
  useEffect(close, [path]);
  const current = (h: string) => (path === h ? "page" as const : undefined);
  const link = "flex items-center text-base font-medium whitespace-nowrap transition-colors hover:text-leaf-bright aria-[current=page]:text-leaf-bright";
  return (
    <header className="sticky top-0 z-30 border-b border-forest-line bg-forest" onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="wrap flex h-16 items-center justify-between gap-5 lg:h-20">
        <Link href="/" className="relative z-10 flex items-start gap-3 self-start lg:gap-4">
          <img src={img("logo")} width={420} height={365} alt="" className="mt-1.5 w-16 drop-shadow-lg lg:mt-2 lg:w-30" />
          <span className="flex h-16 flex-col justify-center leading-tight whitespace-nowrap lg:h-20">
            <span className="text-lg font-semibold lg:text-xl">Dream Design</span>
            <span className="text-sm text-leaf-bright">Tops and Customs</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden h-full gap-6 lg:flex xl:gap-8">
          <div className="flex" onMouseEnter={() => setDrop(true)} onMouseLeave={() => setDrop(false)}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDrop(false)}>
            <Link href="/services/" onClick={close} aria-current={path.startsWith("/services") ? "page" : undefined} className={link}>Services</Link>
            <button type="button" aria-label="Show all services" aria-expanded={drop} aria-controls="services-menu" onClick={(e) => setDrop(e.detail > 0 || !drop)} className="cursor-pointer px-1.5 hover:text-leaf-bright">
              <Icon name="down" className={`size-4 transition-transform ${drop ? "rotate-180" : ""}`} />
            </button>
            <div id="services-menu" className={`on-light absolute inset-x-0 top-full transition-[opacity,translate,visibility] duration-200 ${drop ? "" : "invisible -translate-y-2 opacity-0"}`}>
              <div className="wrap">
                <ul className="ml-auto grid max-w-[62rem] grid-cols-3 gap-1 rounded-b-2xl border-t-4 border-leaf bg-white p-4 text-ink shadow-[0_24px_60px_rgb(14_24_13/0.35)]">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}/`} onClick={close} aria-current={current(`/services/${s.slug}/`)} className="group flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-mist aria-[current=page]:bg-mist">
                        <img src={img(s.cover.src)} width={1000} height={750} alt="" loading="lazy" className="size-16 shrink-0 rounded-lg object-cover" />
                        <span className="leading-snug">
                          <span className="block font-semibold group-hover:text-leaf-dark">{s.title}</span>
                          <span className="text-sm text-muted">{s.short}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li className="col-span-2">
                    <Link href="/contact/" onClick={close} className="flex h-full items-center justify-between rounded-lg bg-forest px-6 py-4 text-white transition-colors hover:bg-forest-line">
                      <span className="leading-snug"><span className="block font-semibold">Not sure what you need?</span><span className="text-sm text-sage">Tell us about the room and we will help you choose.</span></span>
                      <Icon name="right" className="size-6 text-leaf-bright" />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {nav.map(([t, h]) => <Link key={h} href={h} aria-current={current(h)} className={link}>{t}</Link>)}
        </nav>

        <a href={site.tel} className="btn-leaf hidden px-5 whitespace-nowrap xl:inline-flex"><Icon name="phone" />{site.phone}</a>
        <div className="flex items-center gap-1 lg:hidden">
          <a href={site.tel} aria-label={`Call ${site.phone}`} className="flex size-12 items-center justify-center text-leaf-bright max-[379px]:hidden"><Icon name="phone" className="size-6" /></a>
          <button type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => panel.current?.showModal()} className="-mr-3 flex size-12 cursor-pointer flex-col items-end justify-center gap-1.5 pr-3">
            <span className="h-0.5 w-7 bg-white" /><span className="h-0.5 w-5 bg-leaf-bright" /><span className="h-0.5 w-7 bg-white" />
          </button>
        </div>
      </div>

      <dialog ref={panel} aria-label="Menu" onClick={(e) => e.target === e.currentTarget && close()} className="drawer m-0 ml-auto h-dvh max-h-none w-[min(23rem,88vw)] max-w-none rounded-l-2xl bg-forest text-white lg:hidden">
        <div className="flex min-h-full flex-col">
          <div className="flex h-18 shrink-0 items-center justify-between border-b border-forest-line pr-3 pl-6">
            <span className="flex items-center gap-3 leading-tight">
              <img src={img("logo")} width={420} height={365} alt="" className="w-13" />
              <span><span className="block font-semibold">Dream Design</span><span className="text-sm text-leaf-bright">Tops and Customs</span></span>
            </span>
            <button type="button" aria-label="Close menu" onClick={close} className="flex size-12 cursor-pointer items-center justify-center"><Icon name="close" className="size-7" /></button>
          </div>
          <nav aria-label="Mobile" className="grow px-6 py-2">
            <button type="button" aria-expanded={sub} aria-controls="mobile-services" onClick={() => setSub(!sub)} className="flex w-full cursor-pointer items-center justify-between py-4 text-lg font-medium">
              Services<Icon name="down" className={`size-5 text-leaf-bright transition-transform ${sub ? "rotate-180" : ""}`} />
            </button>
            <ul id="mobile-services" hidden={!sub} className="pb-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} onClick={close} aria-current={current(`/services/${s.slug}/`)} className="flex items-center gap-3.5 py-1.5 text-base aria-[current=page]:text-leaf-bright">
                    <img src={img(s.cover.src)} width={1000} height={750} alt="" loading="lazy" className="h-11 w-14 rounded-md object-cover" />{s.title}
                  </Link>
                </li>
              ))}
              <li><Link href="/services/" onClick={close} className="block py-3 text-base font-medium text-leaf-bright">See all services</Link></li>
            </ul>
            {nav.map(([t, h]) => <Link key={h} href={h} onClick={close} aria-current={current(h)} className="block border-t border-forest-line py-4 text-lg font-medium aria-[current=page]:text-leaf-bright">{t}</Link>)}
          </nav>
          <div className="grid shrink-0 gap-3 bg-forest-deep p-6">
            <Link href="/contact/" onClick={close} className="btn-leaf">Get a quote</Link>
            <a href={site.tel} className="btn-line"><Icon name="phone" />{site.phone}</a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
