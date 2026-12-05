"use client";

import React, { useEffect, useRef, useState } from "react";
import { animate, AnimatePresence, motion, useMotionValue, useReducedMotion, useTransform, MotionValue } from "motion/react";
import { FiMove } from "react-icons/fi";
import { ease } from "./Reveal";
import { Locale } from "./content";

// Extrait simplifié du diagramme de classes du TFE.
const W = 540;
const H = 500;
const BOX_W = 154;
const BOX_H = 92;

const nodes = [
  { name: "User", fields: ["email", "password"], x: 193, y: 204 },
  { name: "Note", fields: ["title", "content"], x: 20, y: 70 },
  { name: "Task", fields: ["dueDate", "priority"], x: 366, y: 55 },
  { name: "Notebook", fields: ["title", "createdAt"], x: 6, y: 305 },
  { name: "Event", fields: ["startDate", "mode"], x: 374, y: 292 },
  { name: "SavedLink", fields: ["url", "clickCounter"], x: 196, y: 394 },
];

const edges: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [3, 1],
];

type Offset = { x: MotionValue<number>; y: MotionValue<number> };

const useOffset = (): Offset => ({ x: useMotionValue(0), y: useMotionValue(0) });

const Edge = ({ from, to, a, b, index }: { from: number; to: number; a: Offset; b: Offset; index: number }) => {
  const x1 = useTransform(a.x, (v) => nodes[from].x + BOX_W / 2 + v);
  const y1 = useTransform(a.y, (v) => nodes[from].y + BOX_H / 2 + v);
  const x2 = useTransform(b.x, (v) => nodes[to].x + BOX_W / 2 + v);
  const y2 = useTransform(b.y, (v) => nodes[to].y + BOX_H / 2 + v);
  return (
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 0.75 }} transition={{ duration: 0.9, delay: 1.1 + index * 0.12, ease }}>
      <motion.line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#10B981" strokeWidth={1.5} strokeDasharray="6 6" className="edge" />
    </motion.g>
  );
};

const ClassDiagram = ({ locale }: { locale: Locale }) => {
  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [touched, setTouched] = useState(false);
  const reduce = useReducedMotion();
  const offsets = [useOffset(), useOffset(), useOffset(), useOffset(), useOffset(), useOffset()];

  useEffect(() => {
    const element = wrap.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / W)));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const canDrag = scale === 1;
  const taskX = offsets[2].x;

  // Un petit coup de pouce pour montrer que les classes bougent.
  useEffect(() => {
    if (reduce || !canDrag || touched) return;
    const timer = setTimeout(() => animate(taskX, [0, 26, -14, 0], { duration: 1.1, ease: "easeInOut" }), 2800);
    return () => clearTimeout(timer);
  }, [reduce, canDrag, touched, taskX]);

  return (
    <figure className="w-full min-w-0">
      <div ref={wrap} className="w-full" style={{ height: H * scale }}>
        <div className="relative origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
          <svg className="absolute inset-0" width={W} height={H} aria-hidden="true">
            {edges.map(([from, to], index) => (
              <Edge key={`${from}-${to}`} from={from} to={to} a={offsets[from]} b={offsets[to]} index={index} />
            ))}
          </svg>
          <AnimatePresence>
            {canDrag && !touched && (
              <motion.div
                key="hint"
                className="pointer-events-none absolute left-[190px] top-[6px] flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-zinc-950 shadow-lg"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: [0, -4, 0] }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ opacity: { delay: 2, duration: 0.4 }, y: { delay: 2, duration: 1.6, repeat: Infinity } }}
                aria-hidden="true"
              >
                <FiMove />
                {locale === "fr" ? "Glisse une classe" : "Drag a class"}
              </motion.div>
            )}
          </AnimatePresence>
          {nodes.map((node, index) => (
            <motion.div
              key={node.name}
              className={`absolute select-none overflow-hidden rounded-xl border bg-white dark:bg-zinc-900 shadow-xl shadow-emerald-950/20 ${
                index === 0 ? "border-primary" : "border-zinc-300 dark:border-zinc-700"
              } ${canDrag ? "cursor-grab active:cursor-grabbing" : ""}`}
              style={{ left: node.x, top: node.y, width: BOX_W, height: BOX_H, x: offsets[index].x, y: offsets[index].y }}
              drag={canDrag}
              onDragStart={() => setTouched(true)}
              dragConstraints={{ left: -node.x, top: -node.y, right: W - BOX_W - node.x, bottom: H - BOX_H - node.y }}
              dragElastic={0.15}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.06 }}
              whileDrag={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 180, damping: 15, delay: 0.5 + index * 0.1 }}
            >
              <p className={`px-3 py-1.5 font-mono text-sm font-semibold ${index === 0 ? "bg-primary text-zinc-950" : "bg-zinc-100 dark:bg-zinc-800"}`}>
                {node.name}
              </p>
              <ul className="px-3 py-1.5 font-mono text-xs text-zinc-600 dark:text-zinc-400">
                {node.fields.map((field) => (
                  <li key={field}>{field}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-center text-sm text-zinc-600 dark:text-zinc-400">
        {locale === "fr"
          ? `Extrait simplifié du modèle de mon TFE.${canDrag ? " Déplacez les classes." : ""}`
          : `Simplified extract of my final-year project model.${canDrag ? " Drag the classes." : ""}`}
      </figcaption>
    </figure>
  );
};

export default ClassDiagram;
