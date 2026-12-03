"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll } from "motion/react";
import Reveal from "./Reveal";
import Section from "./Section";
import { education, internship, skillGroups, Locale } from "./content";

export const ExperienceSection = ({ locale }: { locale: Locale }) => {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 80%", "end 55%"] });

  return (
    <Section id="experience" title={locale === "fr" ? "En stage" : "Internship"}>
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <h3 className="text-2xl font-bold">
            {internship.title[locale]}, {internship.company}
          </h3>
          <p className="mt-1 text-zinc-600 dark:text-zinc-400">{internship.period[locale]}</p>
          <p className="mt-4 text-lg leading-relaxed">{internship.summary[locale]}</p>
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">{internship.stack}</p>
          <a href={internship.link.href} target="_blank" rel="noopener noreferrer" className="group mt-8 block overflow-hidden rounded-2xl border border-zinc-300 dark:border-zinc-700">
            <Image src="/images/MyWeb.png" alt={internship.link.label[locale]} width={1850} height={920} sizes="(max-width: 1024px) 100vw, 540px" className="w-full transition-transform duration-700 group-hover:scale-110" />
          </a>
          <a href={internship.link.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-semibold underline underline-offset-4 hover:text-primary">
            {internship.link.label[locale]}
          </a>
        </Reveal>

        <ol ref={list} className="relative space-y-6 pl-10">
          <span className="absolute left-2 top-0 h-full w-1 rounded-full bg-zinc-200 dark:bg-zinc-800" aria-hidden="true" />
          <motion.span className="absolute left-2 top-0 h-full w-1 origin-top rounded-full bg-primary" style={{ scaleY: scrollYProgress }} aria-hidden="true" />
          {internship.contributions[locale].map((item) => (
            <motion.li
              key={item}
              className="rounded-2xl bg-zinc-100 dark:bg-zinc-900 p-6 text-xl font-semibold"
              initial={{ opacity: 0, x: 90 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ type: "spring", stiffness: 90, damping: 16 }}
              whileHover={{ x: 12 }}
            >
              {item}
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  );
};

export const SkillsSection = ({ locale }: { locale: Locale }) => (
  <Section id="skills" title={locale === "fr" ? "Compétences et langues" : "Skills and languages"}>
    <dl className="grid gap-4 md:grid-cols-2">
      {skillGroups.map((group, index) => (
        <Reveal key={group.title.en} delay={index * 0.1} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 transition-colors hover:border-primary">
          <dt className="text-xl font-bold text-primary">{group.title[locale]}</dt>
          <dd className="mt-2 text-lg">{group.items[locale]}</dd>
        </Reveal>
      ))}
    </dl>
  </Section>
);

export const EducationSection = ({ locale }: { locale: Locale }) => (
  <Section id="education" title={locale === "fr" ? "Formation" : "Education"}>
    <ul className="space-y-10">
      {education.map((item, index) => (
        <li key={item.school}>
          <Reveal delay={index * 0.1} className="grid gap-2 md:grid-cols-[16rem_1fr]">
            <p className="text-lg font-semibold text-primary">{item.period[locale]}</p>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">{item.title[locale]}</h3>
              <p className="text-zinc-600 dark:text-zinc-400">{item.school}</p>
              {item.detail && <p className="mt-2">{item.detail[locale]}</p>}
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  </Section>
);
