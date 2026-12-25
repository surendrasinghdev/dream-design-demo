import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { PageTop } from "@/components/Sections";
import { QuoteForm } from "@/components/QuoteForm";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact and quotes" };

export default function Page() {
  const row = "flex items-start gap-4 border-b border-forest-line py-5";
  return (
    <>
      <PageTop title="Tell us about your project" text="Call for the quickest answer, or leave your details and say what you need done." />
      <section className="wrap grid gap-8 py-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16 lg:py-24">
        <div className="max-lg:order-2">
          <h2 className="text-2xl font-light lg:text-4xl">Reach us directly</h2>
          <ul className="mt-3 lg:mt-5">
            <li className={row}><Icon name="phone" className="mt-1 size-7 shrink-0 text-leaf-bright" /><span><span className="block text-base text-sage">Phone</span><a href={site.tel} className="text-2xl hover:text-leaf-bright">{site.phone}</a></span></li>
            <li className={row}><Icon name="mail" className="mt-1 size-7 shrink-0 text-leaf-bright" /><span><span className="block text-base text-sage">Email</span><a href={`mailto:${site.email}`} className="text-lg hover:text-leaf-bright">{site.email}</a></span></li>
            <li className={row}><Icon name="crew" className="mt-1 size-7 shrink-0 text-leaf-bright" /><span><span className="block text-base text-sage">Address</span><a href={site.google} target="_blank" rel="noreferrer" className="text-lg hover:text-leaf-bright">{site.street}<br />{site.city}</a></span></li>
          </ul>
        </div>
        <div><h2 className="mb-4 text-2xl font-light lg:text-4xl">Get a quote</h2><QuoteForm /></div>
      </section>
    </>
  );
}
