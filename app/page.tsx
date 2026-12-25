import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <div id="top" className="pb-18 lg:pb-0">
      <p className="bg-green-deep px-4 py-2 text-center text-sm text-cream">
        Design concept for Dream Design Tops and Customs. Not the live website.
      </p>
      <Header />
      <main>
        <Hero />
        <Services />
      </main>
      <div className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-2 gap-3 border-t border-green/15 bg-cream p-3 lg:hidden">
        <a href={site.tel} className="btn-outline px-2">Call</a>
        <a href="#quote" className="btn-primary px-2">Get a quote</a>
      </div>
    </div>
  );
}
