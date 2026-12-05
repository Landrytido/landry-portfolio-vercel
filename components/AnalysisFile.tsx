"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import Reveal from "./Reveal";
import { container } from "./Section";
import { analysis, Locale } from "./content";

const Stat = ({ value, label }: { value: number; label: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const count = useMotionValue(reduce ? value : 0);
  const shown = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    if (inView && !reduce) {
      const controls = animate(count, value, { duration: 1.4, ease: [0.16, 1, 0.3, 1] });
      return () => controls.stop();
    }
  }, [inView, reduce, count, value]);

  return (
    <div ref={ref} className="rounded-2xl bg-zinc-100 dark:bg-zinc-900 p-6">
      <motion.p className="text-6xl font-black tracking-tighter text-primary">{shown}</motion.p>
      <p className="mt-2 text-zinc-700 dark:text-zinc-300">{label}</p>
    </div>
  );
};

const W = 960;
const PAD = 70;
const ROW = 46;
const TOP = 92;

const Sequence = ({ locale }: { locale: Locale }) => {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { once: true, amount: 0.35 });
  const [tab, setTab] = useState(0);
  const [run, setRun] = useState(0);
  const [shown, setShown] = useState(0);
  const scenario = analysis.scenarios[tab];
  const total = scenario.messages.length;
  const names = scenario.participants;
  const xs = names.map((_, i) => PAD + (i * (W - PAD * 2)) / (names.length - 1));
  const height = TOP + total * ROW + 10;

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setShown(total);
      return;
    }
    setShown(0);
    const timer = setInterval(() => {
      setShown((value) => {
        if (value >= total) {
          clearInterval(timer);
          return value;
        }
        return value + 1;
      });
    }, 650);
    return () => clearInterval(timer);
  }, [inView, tab, run, reduce, total]);

  return (
    <div ref={wrap}>
      <h3 className="text-2xl md:text-3xl font-bold tracking-tight">{analysis.sequenceTitle[locale]}</h3>
      <div className="mt-6 flex flex-wrap items-center gap-3" role="tablist">
        {analysis.scenarios.map((item, index) => (
          <button
            key={item.name.en}
            role="tab"
            aria-selected={tab === index}
            onClick={() => setTab(index)}
            className={`rounded-full border px-5 py-2 font-semibold transition-colors ${
              tab === index
                ? "border-primary bg-primary text-zinc-950"
                : "border-zinc-400 dark:border-zinc-600 hover:border-primary"
            }`}
          >
            {item.name[locale]}
          </button>
        ))}
        <button
          onClick={() => setRun((value) => value + 1)}
          disabled={shown < total}
          className="ml-auto rounded-full px-4 py-2 font-semibold underline underline-offset-4 hover:text-primary disabled:opacity-40"
        >
          {analysis.replay[locale]}
        </button>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 p-4">
        <svg viewBox={`0 0 ${W} ${height}`} className="min-w-[820px] w-full" aria-hidden="true">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" className="fill-primary" />
            </marker>
          </defs>
          {names.map((name, i) => (
            <g key={name}>
              <line x1={xs[i]} y1={46} x2={xs[i]} y2={height} className="stroke-zinc-300 dark:stroke-zinc-700" strokeDasharray="4 6" />
              <rect x={xs[i] - 66} y={8} width={132} height={36} rx={10} className="fill-zinc-100 dark:fill-zinc-800 stroke-zinc-300 dark:stroke-zinc-700" />
              <text x={xs[i]} y={31} textAnchor="middle" className="fill-zinc-900 dark:fill-zinc-100 font-mono text-[12px] font-semibold">
                {name}
              </text>
            </g>
          ))}
          {scenario.messages.map((message, i) => {
            const y = TOP + i * ROW;
            const x1 = xs[message.from];
            const x2 = xs[message.to];
            const self = message.from === message.to;
            const back = message.to < message.from;
            const visible = shown > i;
            const label = (
              <text
                x={self ? x1 + 36 : (x1 + x2) / 2}
                y={self ? y + 15 : y - 8}
                textAnchor={self ? "start" : "middle"}
                className="fill-zinc-800 dark:fill-zinc-200 stroke-white dark:stroke-[#18181b] text-[13px] [paint-order:stroke]"
                strokeWidth={4}
              >
                {i + 1}. {message.text[locale]}
              </text>
            );
            return (
              <motion.g key={`${tab}-${i}`} initial={false} animate={{ opacity: visible ? 1 : 0 }} transition={{ duration: 0.35 }}>
                {self ? (
                  <path d={`M ${x1} ${y} h 30 v 22 h -26`} fill="none" strokeWidth={1.8} className="stroke-primary" markerEnd="url(#arrow)" />
                ) : (
                  <line
                    x1={x1 + (back ? -2 : 2)}
                    y1={y}
                    x2={x2 + (back ? 4 : -4)}
                    y2={y}
                    strokeWidth={1.8}
                    strokeDasharray={back ? "6 5" : undefined}
                    className="stroke-primary"
                    markerEnd="url(#arrow)"
                  />
                )}
                {label}
                {visible && !self && !reduce && (
                  <motion.circle
                    key={`${run}-${tab}-${i}`}
                    cy={y}
                    r={5}
                    className="fill-primary"
                    initial={{ cx: x1, opacity: 1 }}
                    animate={{ cx: x2, opacity: [1, 1, 0] }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  />
                )}
              </motion.g>
            );
          })}
        </svg>
      </div>

      <ol className="sr-only">
        {scenario.messages.map((message, i) => (
          <li key={i}>
            {names[message.from]} → {names[message.to]} : {message.text[locale]}
          </li>
        ))}
      </ol>
    </div>
  );
};

const AnalysisFile = ({ locale }: { locale: Locale }) => (
  <section className={`${container} py-24`} aria-labelledby="analysis-title">
    <Reveal>
      <h2 id="analysis-title" className="text-4xl md:text-6xl font-bold tracking-tighter">
        {analysis.title[locale]}
      </h2>
      <p className="mt-3 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">{analysis.intro[locale]}</p>
    </Reveal>

    <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {analysis.stats.map((item) => (
        <li key={item.label.en}>
          <Stat value={item.value} label={item.label[locale]} />
        </li>
      ))}
    </ul>

    <div className="mt-16">
      <Sequence locale={locale} />
    </div>

    <div className="mt-16">
      <Reveal>
        <h3 className="text-2xl md:text-3xl font-bold tracking-tight">{analysis.rulesTitle[locale]}</h3>
      </Reveal>
      <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {analysis.rules[locale].map((rule, index) => (
          <li key={rule}>
            <Reveal delay={(index % 3) * 0.1} className="h-full rounded-2xl border border-zinc-300 dark:border-zinc-800 p-5">
              <p className="font-mono text-sm text-primary">{String(index + 1).padStart(2, "0")}</p>
              <p className="mt-2 leading-relaxed">{rule}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default AnalysisFile;
