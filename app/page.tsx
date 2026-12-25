import { BeforeAfter } from "@/components/BeforeAfter";
import { Header } from "@/components/Header";
import { Icon } from "@/components/Icon";
import { Motion } from "@/components/Motion";
import { QuoteForm } from "@/components/QuoteForm";
import { Reviews } from "@/components/Reviews";
import { Stars } from "@/components/Stars";
import { img, nav, services, site, work } from "@/lib/site";

const reasons = [
  { icon: "crew", title: "One crew, start to finish", text: "Cabinets, tops and tile from the same people. One reviewer describes them reconnecting the sink, gas and appliances too." },
  { icon: "cabinet", title: "Keep what still works", text: "If your cabinet boxes are sound, they can get new doors and a new finish. You don’t have to tear out the whole kitchen." },
  { icon: "price", title: "Remodeling on a real budget", text: "Refurbishing good materials brings the cost down, so a remodel can fit homes that thought they couldn’t afford one." },
] as const;

const steps = [
  { icon: "talk", title: "Tell us what you want", text: "Call, or send the form and tell us about the room." },
  { icon: "measure", title: "We measure and price it", text: "You see the cost before you decide." },
  { icon: "build", title: "We build and install", text: "The same crew takes it to the last cabinet door." },
] as const;

export default function Home() {
  return (
    <div id="top" className="pb-19 lg:pb-0">
      <Motion />
      <p className="bg-forest-deep px-4 py-1.5 text-center text-sm text-sage">
        Design concept<span className="max-sm:hidden"> for Dream Design Tops and Customs</span>. Not the live website.
      </p>
      <Header />
      <main>
        <section className="relative isolate flex items-end overflow-hidden lg:min-h-[42rem] lg:items-center">
          <picture>
            <source media="(max-width: 767px)" srcSet={img("hero-phone")} />
            <img src={img("hero")} width={1920} height={1008} fetchPriority="high"
              alt="Finished white kitchen with a speckled stone island and matching backsplash"
              className="settle absolute inset-0 -z-20 size-full object-cover object-top lg:object-center" />
          </picture>
          <div className="hero-fade absolute inset-0 -z-10" />
          <div className="wrap pt-48 pb-10 lg:py-24">
            <h1 className="rise max-w-[42rem]">
              <span className="eyebrow block text-leaf-bright">Knoxville, Tennessee</span>
              <span className="mt-3 block text-[2.375rem] leading-[1.1] font-light lg:text-[4rem]">New countertops and cabinets, done by one crew</span>
            </h1>
            <p className="rise mt-4 max-w-[34rem] [--d:120ms] lg:mt-5 lg:text-xl lg:font-light">
              Stone tops, custom cabinets, bathrooms and decks from a US veteran-owned shop.
            </p>
            <div className="rise mt-8 hidden gap-3 [--d:240ms] lg:flex">
              <a href="#quote" className="btn-leaf"><Icon name="mail" />Get a quote</a>
              <a href={site.tel} className="btn-line bg-forest/70"><Icon name="phone" />{site.phone}</a>
            </div>
          </div>
        </section>

        <section id="services" className="wrap pb-13 lg:pb-28">
          <h2 className="sr-only">Services</h2>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {services.map((s, n) => (
              <a key={s.title} href="#quote" data-reveal="" style={{ "--d": `${n * 80}ms` } as React.CSSProperties} className="group relative isolate flex h-52 flex-col justify-end overflow-hidden p-4 sm:h-80 sm:p-6 lg:h-[25rem]">
                <img src={img(s.photo)} width={720} height={900} alt={s.alt} loading="lazy"
                  className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="photo-fade absolute inset-0 -z-10" />
                <h3 className="text-lg leading-tight font-semibold sm:text-2xl">{s.title}</h3>
                <p className="mt-1 text-base max-sm:hidden">{s.text}</p>
                <span className="mt-3 h-1 w-10 sm:mt-4 bg-leaf transition-all group-hover:w-20" />
              </a>
            ))}
          </div>
        </section>

        <section id="about" className="wrap grid gap-5 pb-13 lg:grid-cols-[20rem_1fr] lg:gap-16 lg:pb-28">
          <h2><span className="eyebrow block text-leaf-bright">Welcome to</span><span className="title block">Dream Design</span></h2>
          <div className="max-w-[44rem] space-y-5 lg:text-lg">
            <p className="text-xl leading-relaxed font-medium lg:text-2xl">
              Kyle Tague is a US military veteran who has worked with stone, tile and cabinets for more than 15 years.
            </p>
            <p className="text-sage">
              He and his crew remodel kitchens and bathrooms around Knoxville. They fit countertops, build cabinets, refinish old ones, lay tile and flooring, and add decks and rooms.
            </p>
            <a href="#quote" className="btn-leaf mt-3">Tell us about your project</a>
          </div>
        </section>

        <section id="before-after" className="bg-forest-deep">
          <div className="section wrap grid items-center gap-7 lg:grid-cols-[20rem_1fr] lg:gap-16">
            <div>
              <h2><span className="eyebrow block text-leaf-bright">Before and after</span><span className="title block">Drag to see the change</span></h2>
              <p className="mt-4 text-sage">Sample only: the “before” is the same photo, recolored to show how this slider works. Kyle’s real before and after shots go here.</p>
            </div>
            <div data-reveal=""><BeforeAfter before="sample-before" after="sample-after" /></div>
          </div>
        </section>

        <section id="work" className="pt-13 lg:pt-28">
          <div className="wrap pb-8 text-center lg:pb-14">
            <h2><span className="eyebrow block text-leaf-bright">Our</span><span className="title block">Recent work</span></h2>
            <p className="mx-auto mt-4 max-w-[36rem] text-sage">Every photo here is from a job by Kyle and his crew.</p>
          </div>
          <ul className="grid grid-cols-2 lg:grid-cols-3">
            {work.map((w, n) => (
              <li key={w.photo} className={`relative isolate aspect-[4/3] overflow-hidden ${n === 0 ? "max-lg:col-span-2" : ""}`}>
                <img src={img(w.photo)} width={800} height={600} alt={w.title} loading="lazy" className="size-full object-cover transition-transform duration-500 hover:scale-105" />
                <div className="photo-fade pointer-events-none absolute inset-0" />
                <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 p-3 text-sm leading-snug font-medium sm:p-5 sm:text-base">{w.title}</p>
              </li>
            ))}
          </ul>
          <div className="wrap pt-8 text-center lg:pt-12">
            <a href={site.facebook} target="_blank" rel="noreferrer" className="btn-line">See more on Facebook</a>
          </div>
        </section>

        <section className="section wrap">
          <h2 className="text-center"><span className="eyebrow block text-leaf-bright">Why choose</span><span className="title block">Kyle and his crew?</span></h2>
          <div className="mt-8 grid gap-3 lg:mt-12 lg:grid-cols-3 lg:gap-5">
            {reasons.map((r, n) => (
              <article key={r.title} data-reveal="" style={{ "--d": `${n * 100}ms` } as React.CSSProperties} className="grid grid-cols-[auto_1fr] gap-x-4 border border-forest-line p-5 transition-colors hover:border-leaf lg:block lg:p-10 lg:text-center">
                <span className="row-span-2 flex size-12 items-center justify-center bg-leaf text-forest-deep lg:mx-auto lg:size-18"><Icon name={r.icon} className="size-7 lg:size-9" /></span>
                <h3 className="text-lg font-semibold lg:mt-6 lg:text-2xl">{r.title}</h3>
                <p className="mt-1 text-base text-sage lg:mt-3 lg:text-[1.0625rem]">{r.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="on-light section bg-mist text-ink">
          <div className="wrap">
            <h2 className="text-center"><span className="eyebrow block text-leaf-dark">How it works</span><span className="title block">Three steps to a new room</span></h2>
            <ol className="mt-8 grid gap-3 lg:mt-12 lg:grid-cols-3 lg:gap-5">
              {steps.map((s, n) => (
                <li key={s.title} data-reveal="" style={{ "--d": `${n * 100}ms` } as React.CSSProperties} className="grid grid-cols-[auto_1fr] gap-x-4 bg-white p-5 lg:block lg:p-10">
                  <div className="row-span-2 flex items-center justify-between text-leaf-dark">
                    <Icon name={s.icon} className="size-12 max-lg:hidden" />
                    <span className="w-8 text-center text-5xl font-light" aria-hidden="true">{n + 1}</span>
                  </div>
                  <h3 className="text-lg font-semibold lg:mt-6 lg:text-2xl">{s.title}</h3>
                  <p className="mt-1 text-base text-muted lg:mt-2 lg:text-[1.0625rem]">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <Reviews />

        <section className="on-light bg-mist py-10 text-ink lg:py-16">
          <div className="wrap">
            <h2 className="text-center text-2xl font-light lg:text-3xl">Awards and recognition</h2>
            <ul className="mt-6 grid grid-cols-2 gap-3 text-center lg:mt-8 lg:grid-cols-4 lg:gap-5">
              <li className="bg-white p-5 lg:p-7"><span className="block text-lg font-semibold">US veteran-owned</span><span className="text-base text-muted">On Google</span></li>
              <li className="bg-white p-5 lg:p-7"><span className="block text-lg font-semibold">4.5 stars</span><span className="text-base text-muted">20 Google reviews</span></li>
              {["Award badge", "Trade membership"].map((s) => (
                <li key={s} className="border-2 border-dashed border-[#8a9688] p-5 lg:p-7"><span className="block text-lg font-semibold">{s}</span><span className="text-base text-muted">Sample spot</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-leaf text-forest-deep">
          <div className="wrap flex flex-col items-center justify-center gap-4 py-8 text-center lg:flex-row lg:gap-14 lg:py-12">
            <h2 className="text-2xl lg:text-4xl lg:font-light">Ready to start your remodel?</h2>
            <a href={site.tel} className="btn bg-forest text-white hover:bg-forest-deep"><Icon name="phone" />Call {site.phone}</a>
          </div>
        </section>

        <section id="quote" className="section wrap grid scroll-mt-10 gap-7 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2><span className="eyebrow block text-leaf-bright">Get a quote</span><span className="title block">Tell us about your kitchen, bath or deck</span></h2>
            <p className="mt-5 max-w-[30rem] text-sage lg:text-lg">Leave your number and what you need done, or call Kyle now.</p>
            <a href={site.tel} className="mt-6 inline-flex items-center gap-3 text-3xl font-light hover:text-leaf-bright lg:text-4xl"><Icon name="phone" className="size-8 text-leaf-bright" />{site.phone}</a>
            <p className="mt-6 flex flex-wrap items-center gap-x-3 max-lg:hidden gap-y-1"><Stars rating={4.5} />4.5 from 20 Google reviews</p>
          </div>
          <QuoteForm />
        </section>
      </main>

      <footer className="bg-forest-deep">
        <div className="wrap grid grid-cols-[2fr_3fr] gap-x-6 gap-y-8 py-10 lg:grid-cols-[1.3fr_1fr_1.2fr] lg:py-20">
          <div className="max-lg:col-span-2 max-lg:flex max-lg:items-center max-lg:gap-5">
            <img src={img("logo")} width={420} height={365} alt="Dream Design Tops and Customs logo" loading="lazy" className="w-24 lg:w-44" />
            <p className="text-sage lg:mt-5">US veteran-owned<br />Knoxville, Tennessee</p>
          </div>
          <nav aria-label="Footer">
            <h2 className="eyebrow text-leaf-bright">Explore</h2>
            <ul className="mt-4">{nav.map(([t, h]) => <li key={h}><a href={h} className="inline-block py-1.5 hover:text-leaf-bright">{t}</a></li>)}</ul>
          </nav>
          <div>
            <h2 className="eyebrow text-leaf-bright">Get in touch</h2>
            <ul className="mt-4 [&_a]:inline-block [&_a]:py-1.5 [&_a:hover]:text-leaf-bright">
              <li><a href={site.tel}>{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={site.facebook} target="_blank" rel="noreferrer">Facebook</a></li>
              <li className="py-1.5 text-sage">{site.street}<br />{site.city}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-forest-line">
          <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-1 py-5 text-base text-sage">
            <p>{site.name}</p>
            <p>Created by Sanjay</p>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-3 border-t border-forest-line bg-forest p-3 lg:hidden">
        <a href={site.tel} className="btn-line px-2"><Icon name="phone" />Call</a>
        <a href="#quote" className="btn-leaf px-2">Get a quote</a>
      </div>
    </div>
  );
}
