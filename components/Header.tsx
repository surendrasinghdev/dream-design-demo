"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { services } from "@/lib/services";
import { img, nav, site } from "@/lib/site";
import { Icon } from "./Icon";

export function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const close = () => { setMenu(false); setDrop(false); };
  useEffect(close, [path]);
  const current = (h: string) => (path === h ? "page" as const : undefined);
  const link = "flex items-center text-base font-medium whitespace-nowrap transition-colors hover:text-leaf-bright aria-[current=page]:text-leaf-bright";
  return (
    <header className="sticky top-0 z-30 border-b border-forest-line bg-forest" onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="wrap flex h-16 items-center justify-between gap-5 lg:h-20">
        <Link href="/" className="relative z-10 flex items-start gap-3 self-start lg:gap-4">
          <img src={img("logo")} width={420} height={365} alt="" className="mt-1.5 w-16 drop-shadow-lg lg:mt-2 lg:w-30" />
          <span className="flex h-16 flex-col justify-center leading-tight lg:h-20">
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
                <ul className="ml-auto grid max-w-[62rem] grid-cols-3 gap-1 border-t-4 border-leaf bg-white p-4 text-ink shadow-[0_24px_60px_rgb(14_24_13/0.35)]">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}/`} onClick={close} aria-current={current(`/services/${s.slug}/`)} className="group flex items-center gap-4 p-3 transition-colors hover:bg-mist aria-[current=page]:bg-mist">
                        <img src={img(s.cover.src)} width={1000} height={750} alt="" loading="lazy" className="size-16 shrink-0 object-cover" />
                        <span className="leading-snug">
                          <span className="block font-semibold group-hover:text-leaf-dark">{s.title}</span>
                          <span className="text-sm text-muted">{s.short}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li className="col-span-2">
                    <Link href="/contact/" onClick={close} className="flex h-full items-center justify-between bg-forest px-6 py-4 text-white transition-colors hover:bg-forest-line">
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
        <button type="button" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}
          className="min-h-11 cursor-pointer border border-leaf px-4 text-base font-semibold lg:hidden">{menu ? "Close" : "Menu"}</button>
      </div>

      <nav id="menu" aria-label="Mobile" hidden={!menu} className="max-h-[calc(100svh-10.75rem)] overflow-y-auto border-t border-forest-line lg:hidden">
        <div className="wrap py-2">
          <button type="button" aria-expanded={drop} aria-controls="mobile-services" onClick={() => setDrop(!drop)} className="flex w-full cursor-pointer items-center justify-between py-3 font-medium">
            Services<Icon name="down" className={`size-5 text-leaf-bright transition-transform ${drop ? "rotate-180" : ""}`} />
          </button>
          <ul id="mobile-services" hidden={!drop} className="mb-2 border-l-2 border-leaf pl-4">
            <li><Link href="/services/" onClick={close} className="block py-2.5 text-base text-sage">All services</Link></li>
            {services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}/`} onClick={close} className="block py-2.5 text-base">{s.title}</Link></li>)}
          </ul>
          {nav.map(([t, h]) => <Link key={h} href={h} onClick={close} className="block border-t border-forest-line py-3 font-medium">{t}</Link>)}
        </div>
      </nav>
    </header>
  );
}
