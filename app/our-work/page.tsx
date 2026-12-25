import type { Metadata } from "next";
import { CtaBand, PageTop } from "@/components/Sections";
import { WorkGrid } from "@/components/WorkGrid";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Our work" };

export default function Page() {
  return (
    <>
      <PageTop title="Kitchens, baths and more from around Knoxville" text="Real jobs, photographed by the crew. Choose a type of work to narrow it down." />
      <h2 className="sr-only">Photos</h2>
      <WorkGrid />
      <p className="wrap py-10 text-center lg:py-16"><a href={site.facebook} target="_blank" rel="noreferrer" className="btn-line">See more on Facebook</a></p>
      <CtaBand text="Like something you see?" />
    </>
  );
}
