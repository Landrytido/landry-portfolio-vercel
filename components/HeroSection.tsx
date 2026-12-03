"use client";

import React from "react";
import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import ClassDiagram from "./ClassDiagram";
import { ease } from "./Reveal";
import { container } from "./Section";
import { EMAIL, GITHUB, LINKEDIN, Locale } from "./content";

const link = "underline underline-offset-4 hover:text-primary";

const BigWord = ({ word, delay, className }: { word: string; delay: number; className?: string }) => (
  <span className="block overflow-hidden whitespace-nowrap pb-1" aria-hidden="true">
    {word.split("").map((letter, index) => (
      <motion.span
        key={index}
        className={`inline-block ${className ?? ""}`}
        initial={{ y: "110%", rotate: 12 }}
        animate={{ y: 0, rotate: 0 }}
        transition={{ duration: 0.8, delay: delay + index * 0.05, ease }}
      >
        {letter}
      </motion.span>
    ))}
  </span>
);

const Rise = ({ children, delay, className }: { children: React.ReactNode; delay: number; className?: string }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay, ease }}>
    {children}
  </motion.div>
);

const HeroSection = ({ locale }: { locale: Locale }) => {
  const fr = locale === "fr";
  const mouseX = useMotionValue(-600);
  const mouseY = useMotionValue(-600);
  const spotlight = useMotionTemplate`radial-gradient(480px circle at ${mouseX}px ${mouseY}px, rgba(16,185,129,0.14), transparent 70%)`;

  return (
    <section
      className="relative"
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        mouseX.set(event.clientX - box.left);
        mouseY.set(event.clientY - box.top);
      }}
    >
      <motion.div className="pointer-events-none absolute inset-0" style={{ background: spotlight }} aria-hidden="true" />
      <div className={`${container} relative grid min-h-[100dvh] items-center gap-12 pt-24 pb-12 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_540px]`}>
        <div>
          <h1 className="text-7xl sm:text-8xl lg:text-7xl xl:text-8xl font-black uppercase tracking-tighter leading-[0.95]">
            <span className="sr-only">Landry Tido</span>
            <BigWord word="Landry" delay={0.1} />
            <BigWord word="Tido" delay={0.35} className="text-primary" />
          </h1>
          <Rise delay={0.7}>
            <p className="mt-6 text-2xl font-semibold">
              {fr ? "Analyste fonctionnel junior, développeur full-stack." : "Junior functional analyst, full-stack developer."}
            </p>
            <p className="mt-3 max-w-md text-zinc-600 dark:text-zinc-400">
              {fr
                ? "Je cherche un premier poste en CDI en Belgique, en analyse en priorité, ouvert au développement."
                : "Looking for a first permanent (CDI) role in Belgium: analysis first, open to development."}
            </p>
          </Rise>
          <Rise delay={0.9} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
            <a href="#projects" className="rounded-full bg-emerald-700 px-6 py-3 font-semibold text-white transition-transform hover:-translate-y-1 active:scale-95">
              {fr ? "Voir mes projets" : "View my projects"}
            </a>
            <a href="/CV.pdf" download="Landry-Tido-CV.pdf" className="rounded-full border border-zinc-400 dark:border-zinc-600 px-6 py-3 font-semibold transition-transform hover:-translate-y-1 hover:border-primary active:scale-95">
              {fr ? "Mon CV (PDF)" : "Resume (PDF, French)"}
            </a>
          </Rise>
          <Rise delay={1.05} className="mt-8 flex items-center gap-5">
            <Image src="/images/portrait.jpg" alt={fr ? "Portrait de Landry Tido" : "Portrait of Landry Tido"} width={56} height={56} className="h-14 w-14 rounded-full object-cover ring-2 ring-primary" priority />
            <a href={`mailto:${EMAIL}`} className={link}>E-mail</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={link}>GitHub</a>
          </Rise>
        </div>
        <ClassDiagram locale={locale} />
      </div>
    </section>
  );
};

export default HeroSection;
