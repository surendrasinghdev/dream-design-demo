"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Slides [data-reveal] blocks in once as they enter the screen. Without JS or with reduced motion they are simply visible. */
export function Motion() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) {
        e.target.classList.remove("reveal-wait");
        io.unobserve(e.target);
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    for (const el of document.querySelectorAll("[data-reveal]")) {
      if (el.getBoundingClientRect().top < innerHeight) continue;
      el.classList.add("reveal", "reveal-wait");
      io.observe(el);
    }
    return () => io.disconnect();
  }, [path]);
  return null;
}
