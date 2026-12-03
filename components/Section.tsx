import React from "react";
import Reveal from "./Reveal";

export const container = "mx-auto w-full max-w-6xl px-4 sm:px-6";

const Section = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <section id={id} className={`${container} py-24`}>
    <Reveal>
      <h2 className="mb-12 text-4xl md:text-6xl font-bold tracking-tighter">{title}</h2>
    </Reveal>
    {children}
  </section>
);

export default Section;
