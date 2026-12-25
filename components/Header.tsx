"use client";

import { useState } from "react";
import { photos, site } from "@/lib/site";
import { Photo } from "./Photo";

const links = [["Services", "#services"], ["Our work", "#work"], ["Reviews", "#reviews"], ["About", "#about"]];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-green/15 bg-cream" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="wrap flex h-16 items-center justify-between gap-6 lg:h-20">
        <a href="#top" className="flex items-center gap-3 font-heading text-base leading-tight font-semibold text-green lg:text-lg">
          {photos.logo && <Photo photo={photos.logo} missing="logo" eager className="h-11 w-auto rounded-none lg:h-14" />}
          <span>Dream Design<br />Tops and Customs</span>
        </a>
        <nav aria-label="Main" className="hidden gap-7 lg:flex">
          {links.map(([t, h]) => <a key={h} href={h} className="font-medium underline-offset-8 hover:underline">{t}</a>)}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <a href={site.tel} className="font-semibold whitespace-nowrap text-green">{site.phone}</a>
          <a href="#quote" className="btn-primary">Get a quote</a>
        </div>
        <button type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}
          className="min-h-11 cursor-pointer rounded-control border border-green/40 px-4 font-semibold text-green lg:hidden">
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="menu" aria-label="Mobile" hidden={!open} className="border-t border-green/15 lg:hidden">
        <div className="wrap py-2">
          {links.map(([t, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block py-3 font-medium">{t}</a>)}
        </div>
      </nav>
    </header>
  );
}
