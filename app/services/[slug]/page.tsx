import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Heading, PageTop, QuoteBlock } from "@/components/Sections";
import { Stars } from "@/components/Stars";
import { WorkTile } from "@/components/WorkGrid";
import { services } from "@/lib/services";
import { img, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));
const find = async (p: Props["params"]) => { const { slug } = await p; return services.find((s) => s.slug === slug)!; };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = await find(params);
  return { title: s.title, description: s.intro };
}

export default async function Page({ params }: Props) {
  const s = await find(params);
  const at = services.indexOf(s);
  const more = [1, 2, 3].map((n) => services[(at + n) % services.length]);
  return (
    <>
      <PageTop title={s.headline} text={s.intro} crumbs={[["Services", "/services/"], [s.title, `/services/${s.slug}/`]]} photo={s.cover}>
        <div className="mt-7 hidden gap-3 lg:flex">
          <a href="#quote" className="btn-leaf">Get a quote</a>
          <a href={site.tel} className="btn-line"><Icon name="phone" />{site.phone}</a>
        </div>
      </PageTop>

      <section className="section wrap grid gap-7 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <Heading small="What we do" big={s.title} />
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {s.includes.map((t) => <li key={t} className="flex items-start gap-3 border-b border-forest-line py-3.5"><Icon name="check" className="mt-0.5 size-6 shrink-0 text-leaf-bright" />{t}</li>)}
        </ul>
      </section>

      <section aria-label="Photos of our work">
        <ul className="wrap grid grid-cols-2 gap-3 pb-13 lg:grid-cols-3 lg:gap-4 lg:pb-28">
          {s.photos.map((p, n) => <WorkTile key={p.src} src={p.src} alt={p.alt} className={n === 0 ? "max-lg:col-span-2" : ""} />)}
        </ul>
      </section>

      <section className="on-light section bg-mist text-ink">
        <div className="wrap">
          <Heading light small="Good to know" big={s.guideTitle} />
          <div className="mt-7 grid gap-3 lg:mt-12 lg:grid-cols-3 lg:gap-5">
            {s.guide.map((g, n) => (
              <article key={g.title} data-reveal="" style={{ "--d": `${n * 100}ms` } as React.CSSProperties} className="rounded-xl border-t-4 border-leaf bg-white p-5 lg:p-9">
                <h3 className="text-xl font-semibold lg:text-2xl">{g.title}</h3>
                <p className="mt-2 text-muted">{g.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="on-light section bg-white text-ink">
        <div className={`wrap grid gap-9 lg:gap-16 ${s.review ? "lg:grid-cols-[1.2fr_1fr]" : ""}`}>
          <div>
            <Heading light small="Common" big="Questions" />
            <div className="mt-6 max-w-[46rem] border-t border-[#c9d1c7]">
              {s.faq.map((f, n) => (
                <details key={f.q} open={n === 0} className="group border-b border-[#c9d1c7]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">{f.q}<Icon name="down" className="size-6 shrink-0 text-leaf-dark transition-transform group-open:rotate-180" /></summary>
                  <p className="pb-5 text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          {s.review && (
            <figure className="self-start rounded-2xl bg-forest p-7 text-white lg:p-10">
              <Stars className="h-5" />
              <blockquote className="mt-4 text-xl leading-relaxed font-light lg:text-2xl">“{s.review.text}”</blockquote>
              <figcaption className="mt-5"><span className="block font-semibold">{s.review.name}</span><span className="text-sage">{s.review.source} review</span></figcaption>
            </figure>
          )}
        </div>
      </section>

      <QuoteBlock job={s.job} title={`Ask about ${s.title.toLowerCase()}`} />

      <section className="bg-forest-deep py-10 lg:py-20">
        <div className="wrap">
          <h2 className="text-2xl font-light lg:text-4xl">Other services</h2>
          <ul className="mt-5 grid gap-3 lg:mt-8 lg:grid-cols-3 lg:gap-5">
            {more.map((m) => (
              <li key={m.slug}>
                <Link href={`/services/${m.slug}/`} className="group flex items-center gap-4 overflow-hidden rounded-xl bg-forest pr-5 transition-colors hover:bg-forest-line">
                  <img src={img(m.cover.src)} width={1000} height={750} alt="" loading="lazy" className="size-24 object-cover lg:size-28" />
                  <span className="grow leading-snug"><span className="block text-lg font-semibold">{m.title}</span><span className="text-base text-sage">{m.short}</span></span>
                  <Icon name="right" className="size-6 shrink-0 text-leaf-bright" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
