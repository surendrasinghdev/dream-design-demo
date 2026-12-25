import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, Heading, PageTop, Reasons } from "@/components/Sections";
import { Stars } from "@/components/Stars";
import { img, site } from "@/lib/site";

export const metadata: Metadata = { title: "About Kyle" };

const facts = [["15+ years", "working with stone and tile"], ["Since 2019", "as Dream Design Tops and Customs"], ["US veteran", "owned and run in Knoxville"]];

export default function Page() {
  return (
    <>
      <PageTop title="Kyle Tague builds kitchens people can afford" text="A US military veteran with a small crew, a stone shop on Martin Luther King Jr Ave and a habit of saving cabinets others would throw out."
        crumbs={[["About", "/about/"]]} photo={{ src: "kitchen-herringbone", alt: "Kitchen with white cabinets, gray stone tops and a herringbone backsplash" }} />
      <section className="section wrap grid gap-7 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <Heading small="Our" big="Story" />
        <div className="max-w-[44rem] space-y-5 lg:text-lg">
          <p className="text-xl leading-relaxed font-medium lg:text-2xl">Kyle worked with stone and tile for about 15 years before he started Dream Design in December 2019.</p>
          <p className="text-sage">The idea was simple. Plenty of homeowners think a remodel is out of reach. Often it is not, if you keep what is solid and spend on the parts you see and touch.</p>
          <p className="text-sage">Today the crew does countertops, cabinets, tile, floors, bathrooms, decks and additions, so one job does not turn into five phone calls.</p>
        </div>
      </section>
      <section className="border-y border-forest-line bg-forest-deep">
        <dl className="wrap grid gap-5 py-9 sm:grid-cols-3 lg:py-16">
          {facts.map(([a, b]) => <div key={a} className="flex flex-col border-l-4 border-leaf pl-5"><dt className="order-2 text-sage">{b}</dt><dd className="text-3xl font-light lg:text-5xl">{a}</dd></div>)}
        </dl>
      </section>
      <Reasons />
      <section className="on-light bg-white text-ink lg:grid lg:grid-cols-2">
        <img src={img("doors-chevron")} width={1000} height={750} alt="Chevron wood cabinet doors laid out before fitting" loading="lazy" className="h-60 w-full object-cover lg:h-full lg:max-h-[34rem]" />
        <figure className="flex flex-col justify-center p-6 py-10 lg:p-16">
          <Stars className="h-6 self-start" />
          <blockquote className="mt-5 max-w-[34rem] text-xl leading-relaxed font-light lg:text-[1.75rem]">“He is trustworthy, prompt in responses, reliable and fairly priced.”</blockquote>
          <figcaption className="mt-5"><span className="block font-semibold">Ashley Ewert</span><span className="text-muted">Google review</span></figcaption>
          <p className="mt-6 flex flex-wrap gap-3"><Link href="/#reviews" className="btn bg-leaf-dark text-white hover:bg-forest">More reviews</Link><a href={site.facebook} target="_blank" rel="noreferrer" className="btn border-2 border-leaf-dark text-leaf-dark hover:bg-leaf-dark hover:text-white">Facebook</a></p>
        </figure>
      </section>
      <CtaBand text="Want to talk to Kyle?" />
    </>
  );
}
