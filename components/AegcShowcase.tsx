"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Reveal from "./Reveal";
import { container } from "./Section";
import { aegc, Locale } from "./content";

const AegcShowcase = ({ locale }: { locale: Locale }) => {
  const frame = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "center center"] });
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 24 });
  const rotateX = useTransform(progress, [0, 1], [38, 0]);
  const scale = useTransform(progress, [0, 1], [0.76, 1]);

  return (
    <section className={`${container} py-24`}>
      <Reveal>
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">{aegc.title[locale]}</h2>
        <p className="mt-3 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">{aegc.summary[locale]}</p>
      </Reveal>

      <div ref={frame} className="mt-12" style={{ perspective: 1200 }}>
        <motion.a
          href={aegc.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden rounded-2xl border border-zinc-300 dark:border-zinc-700 shadow-2xl shadow-emerald-950/40"
          style={{ rotateX: reduce ? 0 : rotateX, scale: reduce ? 1 : scale }}
        >
          <Image
            src="/images/aegc.png"
            alt={locale === "fr" ? "Page d'accueil du site de l'AEGC" : "AEGC website home page"}
            width={1440}
            height={900}
            sizes="(max-width: 1152px) 100vw, 1104px"
            className="w-full"
          />
        </motion.a>
      </div>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {aegc.features[locale].map((feature, index) => (
          <li key={feature}>
            <Reveal delay={index * 0.1} className="h-full rounded-2xl bg-zinc-100 dark:bg-zinc-900 p-5 text-lg font-semibold">
              {feature}
            </Reveal>
          </li>
        ))}
      </ul>
      <Reveal className="mt-4 rounded-2xl bg-primary p-6 text-zinc-950">
        <p className="text-xl md:text-2xl font-bold tracking-tight">{aegc.repec[locale]}</p>
      </Reveal>
      <div className="mt-6 flex flex-wrap justify-between gap-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{aegc.stack}</p>
        <a href={aegc.link.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4 hover:text-primary">
          {aegc.link.label[locale]}
        </a>
      </div>
    </section>
  );
};

export default AegcShowcase;
