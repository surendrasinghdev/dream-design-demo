import Link from "next/link";
import { services } from "@/lib/services";
import { img, nav, site } from "@/lib/site";
import { Icon } from "./Icon";

export function Footer() {
  const list = "mt-3 [&_a]:inline-block [&_a]:py-1.5 [&_a]:text-base [&_a:hover]:text-leaf-bright";
  return (
    <>
      <footer className="bg-forest-deep">
        <div className="wrap grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-[1.2fr_1.1fr_0.9fr_1.2fr] lg:py-20">
          <div className="max-lg:col-span-2 max-lg:flex max-lg:items-center max-lg:gap-5">
            <img src={img("logo")} width={420} height={365} alt="Dream Design Tops and Customs logo" loading="lazy" className="w-24 lg:w-44" />
            <p className="text-sage lg:mt-5">US veteran-owned<br />Knoxville, Tennessee</p>
          </div>
          <nav aria-label="Services">
            <h2 className="eyebrow text-leaf-bright">Services</h2>
            <ul className={list}>{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}/`}>{s.title}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Footer">
            <h2 className="eyebrow text-leaf-bright">Explore</h2>
            <ul className={list}>{nav.map(([t, h]) => <li key={h}><Link href={h}>{t}</Link></li>)}</ul>
          </nav>
          <div className="max-lg:col-span-2">
            <h2 className="eyebrow text-leaf-bright">Get in touch</h2>
            <ul className={list}>
              <li><a href={site.tel}>{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><a href={site.facebook} target="_blank" rel="noreferrer">Facebook</a></li>
              <li className="py-1.5 text-base text-sage">{site.street}<br />{site.city}</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-forest-line">
          <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-1 py-5 text-base text-sage"><p>{site.name}</p><p>Developed by Surendra</p></div>
        </div>
      </footer>
      <Link href="/contact/" className="fixed top-1/2 right-0 z-20 hidden -translate-y-1/2 rotate-180 items-center rounded-r-xl bg-leaf px-6 py-3 font-semibold tracking-wide text-forest-deep shadow-lg transition-[translate,background-color] [writing-mode:vertical-rl] hover:bg-leaf-bright hover:-translate-x-1 lg:flex">
        Contact us
      </Link>
      <div className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-2 gap-3 border-t border-forest-line bg-forest p-3 lg:hidden">
        <a href={site.tel} className="btn-line px-2"><Icon name="phone" />Call</a>
        <Link href="/contact/" className="btn-leaf px-2">Get a quote</Link>
      </div>
    </>
  );
}
