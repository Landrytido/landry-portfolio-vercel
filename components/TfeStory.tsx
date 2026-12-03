"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import Reveal, { ease } from "./Reveal";
import { container } from "./Section";
import { tfe, Locale } from "./content";

const chip = "rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-3 font-semibold";

// Un point lumineux circule le long d'une suite de composants.
const Pipeline = ({ items }: { items: { name: string; note: string }[] }) => {
  const reduce = useReducedMotion();
  return (
    <ol className="w-full max-w-sm">
      {items.map((item, index) => (
        <li key={item.name}>
          <motion.div
            className={chip}
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.18, ease }}
          >
            <p className="font-mono text-sm">{item.name}</p>
            <p className="text-sm font-normal text-zinc-600 dark:text-zinc-400">{item.note}</p>
          </motion.div>
          {index < items.length - 1 && (
            <div className="relative mx-auto h-8 w-0.5 bg-primary/40">
              {!reduce && (
                <motion.span
                  className="absolute -left-[5px] top-0 h-3 w-3 rounded-full bg-primary"
                  animate={{ y: [0, 22], opacity: [0, 1, 0] }}
                  transition={{ duration: 0.9, repeat: Infinity, delay: index * 0.3 }}
                />
              )}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
};

const Visual = ({ step, locale }: { step: number; locale: Locale }) => {
  const fr = locale === "fr";
  if (step === 0) {
    return (
      <ul className="flex max-w-md flex-wrap justify-center gap-3">
        {tfe.modules[locale].map((name, index) => (
          <motion.li
            key={name}
            className={`${chip} text-lg`}
            initial={{ opacity: 0, x: index % 2 ? 220 : -220, y: (index % 3) * 90 - 90, rotate: index % 2 ? 25 : -25 }}
            whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 90, damping: 14, delay: index * 0.07 }}
          >
            {name}
          </motion.li>
        ))}
      </ul>
    );
  }
  if (step === 1) {
    return (
      <Pipeline
        items={[
          { name: "User", note: fr ? "possède ses données" : "owns its data" },
          { name: "Notebook", note: fr ? "peut contenir des notes" : "can hold notes" },
          { name: "Note", note: fr ? "peut exister sans carnet" : "can exist without a notebook" },
        ]}
      />
    );
  }
  if (step === 2) {
    return (
      <Pipeline
        items={[
          { name: "React", note: fr ? "envoie la requête avec le token" : "sends the request with the token" },
          { name: "JwtAuthFilter", note: fr ? "vérifie le token, extrait le userId" : "checks the token, extracts the userId" },
          { name: "Controller", note: fr ? "délègue au service" : "delegates to the service" },
          { name: "Service", note: fr ? "vérifie à qui appartient la ressource" : "checks who owns the resource" },
          { name: "MySQL", note: fr ? "lit ou enregistre la donnée" : "reads or stores the data" },
        ]}
      />
    );
  }
  return (
    <Pipeline
      items={[
        { name: "Vercel", note: "Frontend React" },
        { name: "Railway", note: "API Spring Boot" },
        { name: "MySQL 8", note: fr ? "Base de données sur Railway" : "Database on Railway" },
      ]}
    />
  );
};

const StepText = ({ step, locale }: { step: number; locale: Locale }) => (
  <>
    <h3 className="text-3xl md:text-4xl font-bold tracking-tight">{tfe.steps[step].title[locale]}</h3>
    <p className="mt-4 max-w-md text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">{tfe.steps[step].text[locale]}</p>
  </>
);

const TfeStory = ({ locale }: { locale: Locale }) => {
  const track = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setStep(Math.min(tfe.steps.length - 1, Math.floor(value * tfe.steps.length)));
  });

  const header = (
    <>
      <h2 id="projects-title" className="text-4xl md:text-6xl font-bold tracking-tighter">
        {tfe.title[locale]}
      </h2>
      <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">{tfe.summary[locale]}</p>
    </>
  );

  return (
    <div id="projects">
      {/* Grand écran : la section reste fixe et les étapes défilent. */}
      <div ref={track} className="relative hidden lg:motion-safe:block" style={{ height: `${tfe.steps.length * 90}vh` }}>
        <div className="sticky top-0 flex h-[100dvh] flex-col justify-center pt-16">
          <div className={container}>
            {header}
            <div className="mt-8 grid grid-cols-2 items-center gap-12">
              <div>
                <div className="mb-8 flex gap-2">
                  {tfe.steps.map((item, index) => (
                    <div key={item.title.en} className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                      <motion.div className="h-full origin-left bg-primary" initial={false} animate={{ scaleX: index <= step ? 1 : 0 }} transition={{ duration: 0.4, ease }} />
                    </div>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div key={step} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.3, ease }}>
                    <StepText step={step} locale={locale} />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="flex h-[440px] items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div key={step} className="flex w-full justify-center" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.08 }} transition={{ duration: 0.3, ease }}>
                    <Visual step={step} locale={locale} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <p className="mt-6 text-sm text-zinc-600 dark:text-zinc-400">{tfe.stack}</p>
          </div>
        </div>
      </div>

      {/* Mobile et mouvement réduit : les étapes sont empilées. */}
      <div className={`${container} py-20 lg:motion-safe:hidden`}>
        {header}
        {tfe.steps.map((item, index) => (
          <Reveal key={item.title.en} className="mt-16 overflow-hidden">
            <StepText step={index} locale={locale} />
            <div className="mt-8 flex justify-center">
              <Visual step={index} locale={locale} />
            </div>
          </Reveal>
        ))}
        <p className="mt-10 text-sm text-zinc-600 dark:text-zinc-400">{tfe.stack}</p>
      </div>
    </div>
  );
};

export default TfeStory;
