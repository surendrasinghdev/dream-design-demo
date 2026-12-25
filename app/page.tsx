import Link from "next/link";
import { Hero } from "@/components/Hero";
import { OfferPopup } from "@/components/OfferPopup";
import { Reviews } from "@/components/Reviews";
import { BeforeAfterBlock, Heading, QuoteBlock, Reasons, ServiceCards, StepsShort } from "@/components/Sections";
import { WorkTile } from "@/components/WorkGrid";
import { work } from "@/lib/services";

export default function Home() {
  return (
    <>
      <Hero />
      <section className="wrap pt-12 pb-13 lg:pt-28 lg:pb-28">
        <div className="mb-7 lg:mb-12"><Heading small="Our" big="Services" /></div>
        <ServiceCards />
      </section>
      <section className="wrap grid gap-5 pb-13 lg:grid-cols-[20rem_1fr] lg:gap-16 lg:pb-28">
        <Heading small="Welcome to" big="Dream Design" />
        <div className="max-w-[44rem] space-y-5 lg:text-lg">
          <p className="text-xl leading-relaxed font-medium lg:text-2xl">Kyle Tague is a US military veteran who has worked with stone, tile and cabinets for more than 15 years.</p>
          <p className="text-sage">He and his crew remodel kitchens and bathrooms around Knoxville. They fit countertops, build cabinets, refinish old ones, lay tile and flooring, and add decks and rooms.</p>
          <Link href="/about/" className="btn-line mt-3">More about Kyle</Link>
        </div>
      </section>
      <BeforeAfterBlock />
      <section className="pt-13 lg:pt-28">
        <div className="wrap pb-8 text-center lg:pb-14">
          <Heading center small="Our" big="Recent work" />
          <p className="mx-auto mt-4 max-w-[36rem] text-sage">Every photo here is from a job by Kyle and his crew.</p>
        </div>
        <ul className="wrap grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
          {work.slice(0, 6).map((w) => <WorkTile key={w.src} src={w.src} alt={w.alt} />)}
        </ul>
        <p className="wrap pt-8 text-center lg:pt-12"><Link href="/our-work/" className="btn-leaf">See all our work</Link></p>
      </section>
      <Reasons />
      <StepsShort />
      <Reviews />
      <div className="bg-forest"><QuoteBlock /></div>
      <OfferPopup />
    </>
  );
}
