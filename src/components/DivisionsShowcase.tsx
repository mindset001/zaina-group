"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { divisions } from "@/lib/divisions";
import TiltTab from "@/components/TiltTab";
import DivisionLogo from "@/components/DivisionLogo";
import Magnetic from "@/components/Magnetic";

const AUTO_ADVANCE_MS = 6000;

export default function DivisionsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = divisions[activeIndex];

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % divisions.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [paused, activeIndex]);

  function selectDivision(index: number) {
    setActiveIndex(index);
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="grid gap-6 lg:grid-cols-[360px_1fr] lg:items-start"
    >
      <div className="flex flex-col gap-3">
        {divisions.map((division, i) => (
          <TiltTab
            key={division.slug}
            division={division}
            active={i === activeIndex}
            progressKey={activeIndex}
            progressRunning={i === activeIndex && !paused}
            durationMs={AUTO_ADVANCE_MS}
            onSelect={() => selectDivision(i)}
          />
        ))}
      </div>

      <div className="relative min-h-[420px] overflow-hidden rounded-lg border border-blue-900/10 bg-white p-8 lg:p-12">
        <motion.div
          key={`glow-${active.slug}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl"
          style={{ background: active.glow }}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={active.slug}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative z-10"
          >
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-md bg-gradient-to-br ${active.gradient}`}
            >
              <DivisionLogo
                division={active}
                size={44}
                iconClassName="h-7 w-7 text-white"
              />
            </div>
            <p
              className={`mt-5 inline-block bg-gradient-to-r ${active.gradient} bg-clip-text text-xs font-bold uppercase tracking-[0.2em] text-transparent`}
            >
              {active.sector}
            </p>
            <h3 className="mt-3 text-2xl font-bold text-blue-900 sm:text-3xl">
              {active.name}
            </h3>
            <p className="mt-4 text-base leading-7 text-slate-600">
              {active.summary}
            </p>

            <ul className="mt-6 space-y-3">
              {active.highlights.map((highlight, i) => (
                <motion.li
                  key={highlight}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.1 + i * 0.07 }}
                  className="flex items-start gap-3 text-sm leading-6 text-slate-700"
                >
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br ${active.gradient}`}
                  />
                  {highlight}
                </motion.li>
              ))}
            </ul>

            <Magnetic className="mt-8">
              <a
                href={active.website}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className={`inline-flex items-center gap-2 rounded-sm bg-gradient-to-br ${active.gradient} px-6 py-3 text-sm font-semibold text-white transition-opacity duration-300 hover:opacity-90`}
              >
                Visit Website
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17L17 7" />
                  <path d="M9 7h8v8" />
                </svg>
              </a>
            </Magnetic>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
