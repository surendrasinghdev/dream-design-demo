import type { Metadata } from "next";
import { CtaBand, Heading, PageTop } from "@/components/Sections";
import { img } from "@/lib/site";

export const metadata: Metadata = { title: "How it works" };

const steps = [
  { title: "Tell us what you want", photo: "kitchen-white-black", alt: "Kitchen with white cabinets and black countertops", text: "Call or send the form. Say which room it is, what bothers you about it and roughly what you want to spend.", you: "A few photos of the room help a lot." },
  { title: "We measure and price it", photo: "cabinets-pantry", alt: "White pantry cabinets being fitted along a wall", text: "Kyle looks at the space, checks what can stay and measures for the rest. You see the cost before you decide.", you: "Ask anything. This is the time to change your mind." },
  { title: "You choose the materials", photo: "top-slab", alt: "Close-up of dark stone with gold veins", text: "Pick the stone, doors, colors, tile and handles. We tell you which ones need more care.", you: "Bring pictures of rooms you like." },
  { title: "We build and install", photo: "top-island", alt: "New stone island top going in while cabinets are being finished", text: "The same crew fits the cabinets, tops and tile, so nobody is waiting on another company.", you: "Clear the cabinets and counters before we start." },
  { title: "We walk through it together", photo: "kitchen-beams", alt: "Finished kitchen with white cabinets and pendant lights", text: "Open every door and drawer with us. If something is not right, say so then and there.", you: "Take your time with this one." },
];

export default function Page() {
  return (
    <>
      <PageTop title="From first call to last cabinet door" text="Remodeling is easier when you know what comes next. Here is how a job runs." />
      <section className="on-light section bg-mist text-ink">
        <div className="wrap">
          <Heading light small="The job" big="Step by step" />
          <ol className="mt-7 grid gap-4 lg:mt-12 lg:gap-6">
            {steps.map((s, n) => (
              <li key={s.title} data-reveal="" className="grid overflow-hidden rounded-xl bg-white sm:grid-cols-[16rem_1fr] lg:grid-cols-[24rem_1fr]">
                <img src={img(s.photo)} width={1000} height={750} alt={s.alt} loading="lazy" className="h-44 w-full object-cover sm:h-full lg:max-h-72" />
                <div className="flex gap-5 p-5 lg:items-center lg:gap-10 lg:p-10">
                  <span aria-hidden="true" className="text-5xl leading-none font-light text-leaf-dark lg:text-8xl">{n + 1}</span>
                  <div>
                    <h3 className="text-xl font-semibold lg:text-2xl">{s.title}</h3>
                    <p className="mt-2 max-w-[36rem] text-muted">{s.text}</p>
                    <p className="mt-3 font-medium text-leaf-dark">{s.you}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand text="Step one takes a few minutes" />
    </>
  );
}
