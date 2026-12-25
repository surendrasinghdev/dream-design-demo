import { photos, type PhotoData } from "@/lib/site";
import { Photo } from "./Photo";

function Card({ title, text, photo, missing, big = false }: {
  title: string; text: string; photo?: PhotoData; missing: string; big?: boolean;
}) {
  return (
    <article className="flex flex-col">
      <Photo photo={photo} missing={missing} className={`w-full ${big ? "h-80 lg:h-[32rem]" : "h-52 lg:h-0 lg:min-h-40 lg:grow"}`} />
      <h3 className={`mt-4 font-semibold ${big ? "text-2xl" : "text-xl"}`}>{title}</h3>
      <p className="mt-1 text-muted">{text}</p>
    </article>
  );
}

export function Services() {
  return (
    <section id="services" className="section bg-stone">
      <div className="wrap">
        <h2 className="max-w-[44rem] text-3xl leading-tight font-bold lg:text-[2.5rem]">One crew for the stone, the cabinets and the tile</h2>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1.2fr_1fr]">
          <Card big title="Countertops" text="Granite, quartz and marble, cut and fitted to your kitchen or bath." photo={photos.countertops} missing="finished countertop" />
          <Card big title="Cabinets" text="New custom cabinets, or new doors and finish on the ones you have." photo={photos.cabinets} missing="finished cabinets" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            <Card title="Bathrooms" text="Showers, vanities, tile and tops." photo={photos.bathrooms} missing="finished bathroom" />
            <Card title="Decks and additions" text="More room, inside or out." photo={photos.decks} missing="finished deck" />
          </div>
        </div>
      </div>
    </section>
  );
}
