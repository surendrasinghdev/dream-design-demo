"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { img, site } from "@/lib/site";
import { Icon } from "./Icon";

const DELAY = 3500;

export function OfferPopup() {
  const box = useRef<HTMLDialogElement>(null);
  const close = () => box.current?.close();

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const open = () => {
      const d = box.current;
      if (!d || d.open) return;
      // Wait while the visitor is in the menu or filling in the form.
      if (document.querySelector("dialog[open]") || document.activeElement?.closest("form")) { t = setTimeout(open, 1500); return; }
      d.showModal();
      d.focus({ preventScroll: true });
    };
    t = setTimeout(open, DELAY);
    return () => clearTimeout(t);
  }, []);

  return (
    <dialog ref={box} tabIndex={-1} aria-labelledby="offer-title" onClick={(e) => e.target === e.currentTarget && close()}
      className="popup on-light m-auto max-h-[calc(100dvh-3rem)] w-[calc(100vw-3rem)] max-w-[21rem] overflow-y-auto rounded-2xl bg-white text-ink shadow-2xl outline-none sm:max-w-[48rem]">
      <div className="grid sm:grid-cols-[1fr_1.15fr]">
        <div className="relative h-36 sm:h-auto">
          <img src={img("top-sink")} width={1000} height={750} alt="Speckled stone countertop with an undermount steel sink" loading="lazy" className="absolute inset-0 size-full object-cover" />
          <p className="offer-badge absolute -bottom-6 left-5 flex size-20 flex-col items-center justify-center rounded-full bg-leaf leading-none font-semibold text-forest-deep shadow-lg sm:top-6 sm:bottom-auto sm:left-6 sm:size-28">
            <span className="text-xl sm:text-3xl">FREE</span><span className="mt-0.5 text-sm sm:text-lg">sink</span>
          </p>
        </div>
        <div className="px-5 pt-9 pb-5 sm:p-10">
          <p className="text-sm font-semibold text-leaf-dark">Kitchen countertop offer</p>
          <h2 id="offer-title" className="mt-1 text-[1.375rem] leading-tight font-semibold sm:mt-2 sm:text-[2rem]">New countertops? The sink is on us.</h2>
          <p className="mt-2 text-base leading-snug text-muted sm:mt-4 sm:leading-relaxed">Get a stainless steel undermount sink with a new granite or quartz kitchen countertop.</p>
          <Link href="/services/countertops/#quote" onClick={close} className="btn-leaf mt-4 w-full px-4 sm:mt-6">Claim my free sink</Link>
          <a href={site.tel} className="mt-1 flex min-h-11 items-center justify-center gap-2 text-base font-semibold text-leaf-dark hover:underline sm:mt-2"><Icon name="phone" />{site.phone}</a>
          <p className="mt-1 text-center text-xs text-muted sm:mt-3 sm:text-sm">Sample offer. Kyle sets the final terms.</p>
        </div>
      </div>
      <button type="button" aria-label="Close offer" onClick={close} className="absolute top-3 right-3 flex size-11 cursor-pointer items-center justify-center rounded-full bg-forest text-white shadow-md transition-colors hover:bg-leaf-dark"><Icon name="close" /></button>
    </dialog>
  );
}
