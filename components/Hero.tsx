import { photos } from "@/lib/site";
import { Photo } from "./Photo";
import { QuoteForm } from "./QuoteForm";

const star = "M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z";

function Stars() {
  return (
    <svg viewBox="0 0 104 20" className="h-5 w-26 shrink-0" aria-hidden="true">
      <defs><clipPath id="rating"><rect width="93.5" height="20" /></clipPath></defs>
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={star} transform={`translate(${i * 21})`} fill="#cfc6b4" />)}
      <g clipPath="url(#rating)">
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={star} transform={`translate(${i * 21})`} className="fill-brass" />)}
      </g>
    </svg>
  );
}

export function Hero() {
  return (
    <section className="wrap grid gap-10 pt-8 pb-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14 lg:pt-14 lg:pb-26">
      <div>
        <h1 className="text-4xl leading-[1.12] font-bold lg:text-[3.25rem] xl:text-[3.5rem]">
          New countertops and cabinets for your Knoxville kitchen, done by one crew
        </h1>
        <p className="mt-5 max-w-[38rem] lg:text-lg">
          Granite, quartz and marble tops, custom cabinets, and refacing for cabinets worth keeping. Kyle and his crew measure, build and install.
        </p>
        <div className="mt-7"><QuoteForm id="quote" /></div>
        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-base">
          <Stars />
          <span>4.5 stars from 20 Google reviews, US veteran-owned</span>
        </p>
      </div>
      <Photo photo={photos.hero} missing="finished kitchen" eager className="h-72 w-full object-right sm:h-96 lg:h-full lg:min-h-[36rem]" />
    </section>
  );
}
