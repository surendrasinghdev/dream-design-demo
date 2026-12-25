"use client";

import { useState } from "react";
import { img, nav, site } from "@/lib/site";
import { Icon } from "./Icon";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 border-b border-forest-line bg-forest" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="wrap flex h-16 items-center justify-between gap-5 lg:h-20">
        <a href="#top" className="flex items-start gap-3 self-start lg:gap-4">
          <img src={img("logo")} width={420} height={365} alt="" className="mt-1.5 w-16 drop-shadow-lg lg:mt-2 lg:w-30" />
          <span className="flex h-16 flex-col justify-center leading-tight lg:h-20">
            <span className="text-lg font-semibold lg:text-xl">Dream Design</span>
            <span className="text-sm text-leaf-bright">Tops and Customs</span>
          </span>
        </a>
        <nav aria-label="Main" className="hidden gap-7 lg:flex">
          {nav.map(([t, h]) => <a key={h} href={h} className="text-base font-medium whitespace-nowrap transition-colors hover:text-leaf-bright">{t}</a>)}
        </nav>
        <a href={site.tel} className="btn-leaf hidden whitespace-nowrap lg:inline-flex"><Icon name="phone" />{site.phone}</a>
        <button type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}
          className="min-h-11 cursor-pointer border border-leaf px-4 text-base font-semibold lg:hidden">
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="menu" aria-label="Mobile" hidden={!open} className="border-t border-forest-line lg:hidden">
        <div className="wrap py-3">
          {nav.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block py-3 font-medium">{t}</a>)}
        </div>
      </nav>
    </header>
  );
}
