import Link from "next/link";
import type { ReactNode } from "react";
import { services, type Photo } from "@/lib/services";
import { img, site } from "@/lib/site";
import { BeforeAfter } from "./BeforeAfter";
import { Icon } from "./Icon";
import { QuoteForm } from "./QuoteForm";

const delay = (n: number, step = 80) => ({ "--d": `${n * step}ms` }) as React.CSSProperties;

export function Heading({ small, big, light = false, center = false }: { small: string; big: string; light?: boolean; center?: boolean }) {
  return (
    <h2 className={center ? "text-center" : ""}>
      <span className={`eyebrow block ${light ? "text-leaf-dark" : "text-leaf-bright"}`}>{small}</span>
      <span className="title block">{big}</span>
    </h2>
  );
}

export function PageTop({ title, text, crumbs = [], photo, children }: { title: string; text: string; crumbs?: [string, string][]; photo?: Photo; children?: ReactNode }) {
  return (
    <section className={`border-b border-forest-line ${photo ? "lg:grid lg:grid-cols-2" : ""}`}>
      <div className={photo ? "px-6 py-9 lg:flex lg:flex-col lg:justify-center lg:py-20 lg:pr-14 lg:pl-[max(1.5rem,calc((100vw-1248px)/2+1.5rem))]" : "wrap py-9 lg:py-20"}>
        <nav aria-label="Breadcrumb" className="text-base text-sage">
          <Link href="/" className="hover:text-white">Home</Link>
          {crumbs.map(([t, h]) => <span key={h}> / <Link href={h} className="hover:text-white">{t}</Link></span>)}
        </nav>
        <h1 className="rise mt-3 max-w-[46rem] text-[2.125rem] leading-[1.12] font-light lg:text-[3.375rem]">{title}</h1>
        <p className="rise mt-4 max-w-[40rem] text-sage [--d:100ms] lg:text-lg">{text}</p>
        {children}
      </div>
      {photo && <img src={img(photo.src)} width={1000} height={750} alt={photo.alt} fetchPriority="high" className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full lg:max-h-[38rem]" />}
    </section>
  );
}

export function ServiceCards() {
  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {services.map((s, n) => (
        <li key={s.slug} data-reveal="" style={delay(n % 4)} className={n === 0 ? "lg:col-span-2" : ""}>
          <Link href={`/services/${s.slug}/`} className="group relative isolate flex h-48 flex-col justify-end overflow-hidden rounded-xl p-4 sm:h-72 sm:p-6 lg:h-80">
            <img src={img(s.cover.src)} width={1000} height={750} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <span className="photo-fade absolute inset-0 -z-10" />
            <h3 className="text-lg leading-tight font-semibold sm:text-2xl">{s.title}</h3>
            <p className="mt-1 text-base max-sm:hidden">{s.short}</p>
            <span className="mt-3 h-1 w-10 rounded-full bg-leaf transition-all group-hover:w-20" />
          </Link>
        </li>
      ))}
      <li className="flex">
        <Link href="/contact/" className="flex w-full flex-col justify-between rounded-xl bg-leaf p-4 text-forest-deep transition-colors hover:bg-leaf-bright sm:p-6 lg:hidden">
          <span className="text-lg leading-tight font-semibold sm:text-2xl">Not sure? Ask us</span><Icon name="right" className="size-7" />
        </Link>
      </li>
    </ul>
  );
}

const reasons = [
  { icon: "crew", title: "One crew, start to finish", text: "Cabinets, tops and tile from the same people. One reviewer describes them reconnecting the sink, gas and appliances too." },
  { icon: "cabinet", title: "Keep what still works", text: "If your cabinet boxes are sound, they can get new doors and a new finish. You don’t have to tear out the whole kitchen." },
  { icon: "price", title: "Remodeling on a real budget", text: "Refurbishing good materials brings the cost down, so a remodel can fit homes that thought they couldn’t afford one." },
] as const;

export function Reasons() {
  return (
    <section className="section wrap">
      <Heading center small="Why choose" big="Kyle and his crew?" />
      <div className="mt-8 grid gap-3 lg:mt-12 lg:grid-cols-3 lg:gap-5">
        {reasons.map((r, n) => (
          <article key={r.title} data-reveal="" style={delay(n, 100)} className="grid grid-cols-[auto_1fr] gap-x-4 rounded-xl border border-forest-line p-5 transition-colors hover:border-leaf lg:block lg:p-10 lg:text-center">
            <span className="row-span-2 flex size-12 items-center justify-center rounded-lg bg-leaf text-forest-deep lg:mx-auto lg:rounded-xl lg:size-18"><Icon name={r.icon} className="size-7 lg:size-9" /></span>
            <h3 className="text-lg font-semibold lg:mt-6 lg:text-2xl">{r.title}</h3>
            <p className="mt-1 text-base text-sage lg:mt-3 lg:text-[1.0625rem]">{r.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

const steps = [
  { icon: "talk", title: "Tell us what you want", text: "Call, or send the form and tell us about the room." },
  { icon: "measure", title: "We measure and price it", text: "You see the cost before you decide." },
  { icon: "build", title: "We build and install", text: "The same crew takes it to the last cabinet door." },
] as const;

export function StepsShort() {
  return (
    <section className="on-light section bg-mist text-ink">
      <div className="wrap">
        <Heading center light small="How it works" big="Three steps to a new room" />
        <ol className="mt-8 grid gap-3 lg:mt-12 lg:grid-cols-3 lg:gap-5">
          {steps.map((s, n) => (
            <li key={s.title} data-reveal="" style={delay(n, 100)} className="grid grid-cols-[auto_1fr] gap-x-4 rounded-xl bg-white p-5 lg:block lg:p-10">
              <div className="row-span-2 flex items-center justify-between text-leaf-dark">
                <Icon name={s.icon} className="size-12 max-lg:hidden" />
                <span className="w-8 text-center text-5xl font-light" aria-hidden="true">{n + 1}</span>
              </div>
              <h3 className="text-lg font-semibold lg:mt-6 lg:text-2xl">{s.title}</h3>
              <p className="mt-1 text-base text-muted lg:mt-2 lg:text-[1.0625rem]">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-center"><Link href="/how-it-works/" className="btn bg-leaf-dark text-white hover:bg-forest">See each step</Link></p>
      </div>
    </section>
  );
}

export function BeforeAfterBlock() {
  return (
    <section className="bg-forest-deep">
      <div className="section wrap grid items-center gap-7 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <div>
          <Heading small="Before and after" big="Drag to see the change" />
          <p className="mt-4 text-sage">Sample photos to show how this slider works, not Kyle’s work. His own before and after shots go here.</p>
        </div>
        <div data-reveal=""><BeforeAfter before="sample-before" after="sample-after" /></div>
      </div>
    </section>
  );
}

export function CtaBand({ text = "Ready to start your remodel?" }: { text?: string }) {
  return (
    <section className="bg-leaf text-forest-deep">
      <div className="wrap flex flex-col items-center justify-center gap-4 py-8 text-center lg:flex-row lg:gap-12 lg:py-12">
        <h2 className="text-2xl lg:text-4xl lg:font-light">{text}</h2>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/contact/" className="btn bg-forest text-white hover:bg-forest-deep">Get a quote</Link>
          <a href={site.tel} className="btn border-2 border-forest hover:bg-forest hover:text-white"><Icon name="phone" />{site.phone}</a>
        </div>
      </div>
    </section>
  );
}

export function QuoteBlock({ job, title = "Tell us about your kitchen, bath or deck" }: { job?: string; title?: string }) {
  return (
    <section id="quote" className="section wrap grid gap-7 lg:grid-cols-2 lg:gap-16">
      <div>
        <Heading small="Get a quote" big={title} />
        <p className="mt-4 max-w-[30rem] text-sage lg:mt-5 lg:text-lg">Leave your number and what you need done, or call Kyle now.</p>
        <a href={site.tel} className="mt-5 inline-flex items-center gap-3 text-3xl font-light hover:text-leaf-bright lg:mt-6 lg:text-4xl"><Icon name="phone" className="size-8 text-leaf-bright" />{site.phone}</a>
      </div>
      <QuoteForm job={job} />
    </section>
  );
}
