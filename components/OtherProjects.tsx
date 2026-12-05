"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { container } from "./Section";
import { otherProjects, Locale } from "./content";

const Card = ({ project, locale }: { project: (typeof otherProjects)[number]; locale: Locale }) => (
  <article className="group relative flex w-[82vw] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 sm:w-[460px]">
    <div className="relative h-60 overflow-hidden bg-emerald-950">
      {project.image ? (
        <Image src={project.image} alt={project.title[locale]} fill sizes="460px" className="object-cover object-top transition-transform duration-700 group-hover:scale-110" />
      ) : (
        <p className="flex h-full items-center justify-center px-6 text-center text-4xl font-black uppercase tracking-tighter text-primary transition-transform duration-700 group-hover:scale-110" aria-hidden="true">
          {project.title[locale]}
        </p>
      )}
    </div>
    <div className="flex flex-1 flex-col p-6">
      <h3 className="text-xl font-bold">{project.title[locale]}</h3>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">{project.description[locale]}</p>
      <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">{project.stack}</p>
      {project.links && (
        <p className="mt-4 flex gap-5">
          {project.links.map((item) => (
            <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4 hover:text-primary">
              {item.label}
              <span className="sr-only"> ({project.title[locale]})</span>
            </a>
          ))}
        </p>
      )}
    </div>
  </article>
);

const OtherProjects = ({ locale }: { locale: Locale }) => {
  const section = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (value) => -value * distance);

  useEffect(() => {
    const measure = () => {
      const element = row.current;
      const pinned = window.innerWidth >= 1024 && !reduce;
      setDistance(pinned && element ? Math.max(0, element.scrollWidth - document.documentElement.clientWidth) : 0);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [reduce, locale]);

  const pinned = distance > 0;

  // Au clavier, on fait défiler la page jusqu'à la carte qui reçoit le focus.
  const showFocused = (event: React.FocusEvent<HTMLElement>) => {
    const card = event.target.closest("article");
    if (!pinned || !event.target.matches(":focus-visible") || !card || !row.current || !section.current) return;
    const offset = card.getBoundingClientRect().left - row.current.getBoundingClientRect().left;
    const first = row.current.firstElementChild!.getBoundingClientRect().left - row.current.getBoundingClientRect().left;
    const top = section.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + Math.min(distance, offset - first), behavior: "instant" });
  };
  const title = locale === "fr" ? "Autres projets" : "Other projects";

  return (
    <div ref={section} style={pinned ? { height: `calc(100dvh + ${distance}px)` } : undefined}>
      <div className={pinned ? "sticky top-0 flex h-[100dvh] flex-col justify-center overflow-clip pt-16" : "py-24"}>
        <div className={container}>
          <h2 className="mb-10 text-4xl md:text-6xl font-bold tracking-tighter">{title}</h2>
        </div>
        <motion.div
          ref={row}
          onFocus={showFocused}
          className={`flex gap-6 px-4 sm:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] ${pinned ? "w-max" : "snap-x overflow-x-auto pb-4"}`}
          style={pinned ? { x } : undefined}
        >
          {otherProjects.map((project) => (
            <Card key={project.title.en} project={project} locale={locale} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default OtherProjects;
