import type { Metadata } from "next";
import { CtaBand, PageTop, Reasons, ServiceCards } from "@/components/Sections";

export const metadata: Metadata = { title: "Services" };

export default function Page() {
  return (
    <>
      <PageTop title="Everything your kitchen, bath and home needs" text="Pick a service to see photos, what is included and answers to common questions." />
      <section className="wrap pt-8 lg:pt-20"><h2 className="sr-only">All services</h2><ServiceCards /></section>
      <Reasons />
      <CtaBand />
    </>
  );
}
