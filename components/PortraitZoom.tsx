"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { FiX } from "react-icons/fi";
import { Locale } from "./content";

const spring = { type: "spring", stiffness: 260, damping: 28 } as const;

// La photo s'agrandit dans un cercle : même forme avant et après le clic.
const PortraitZoom = ({ locale }: { locale: Locale }) => {
  const fr = locale === "fr";
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const alt = fr ? "Portrait de Landry Tido" : "Portrait of Landry Tido";

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    const opener = trigger.current;
    document.body.style.overflow = "hidden";
    close.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={fr ? "Agrandir la photo" : "Enlarge the photo"}
        className="group relative h-14 w-14 shrink-0 cursor-zoom-in rounded-full"
      >
        {!open && (
          <motion.span layoutId="portrait" transition={spring} className="block h-full w-full overflow-hidden rounded-full ring-2 ring-primary">
            <Image src="/images/portrait.jpg" alt={alt} width={56} height={56} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-125" priority />
          </motion.span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            key="overlay"
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              layoutId="portrait"
              transition={spring}
              className="relative h-[min(80vw,26rem)] w-[min(80vw,26rem)] overflow-hidden rounded-full ring-4 ring-primary shadow-2xl shadow-emerald-950/50"
              onClick={(event) => event.stopPropagation()}
            >
              <Image src="/images/portrait-large.jpg" alt={alt} width={900} height={900} className="h-full w-full object-cover" />
            </motion.div>
            <button
              ref={close}
              type="button"
              onClick={() => setOpen(false)}
              aria-label={fr ? "Fermer la photo" : "Close the photo"}
              className="absolute right-4 top-4 rounded-full bg-white/15 p-3 text-white transition-colors hover:bg-white/30"
            >
              <FiX className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PortraitZoom;
