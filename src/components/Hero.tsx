"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import Magnetic from "@/components/Magnetic";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const watermarkOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div ref={ref} className="relative">
      <motion.p
        aria-hidden
        style={{ y: watermarkY, opacity: watermarkOpacity }}
        className="pointer-events-none absolute -top-6 left-1/2 w-full -translate-x-1/2 select-none text-center text-[22vw] font-bold leading-none tracking-tight text-white/[0.04] sm:text-[16vw]"
      >
        ZAINA
      </motion.p>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{ y: contentY }}
        className="relative mx-auto max-w-7xl px-6 py-32 lg:px-8 lg:py-44"
      >
        <motion.p
          variants={item}
          className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-400"
        >
          Founded 2009 · Abuja, Nigeria
        </motion.p>
        <motion.h1
          variants={item}
          className="mt-6 max-w-4xl text-5xl font-bold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl"
        >
          Building progress
          <br />
          across <span className="text-gold-400">five</span> industries.
        </motion.h1>
        <motion.p
          variants={item}
          className="mt-8 max-w-2xl text-lg leading-8 text-white/70"
        >
          Zaina Group Limited is a dynamic and diversified conglomerate with
          strategic investments in Oil & Gas, Logistics, Real Estate,
          Construction, and IT Consulting &mdash; driving progress through
          innovation, sustainability, and excellence.
        </motion.p>
        <motion.div variants={item} className="mt-12 flex flex-wrap gap-5">
          <Magnetic>
            <Link
              href="/#divisions"
              className="block rounded-sm bg-gold-500 px-7 py-3.5 text-sm font-semibold text-navy-950 transition-colors duration-300 hover:bg-gold-400"
            >
              Explore Our Divisions
            </Link>
          </Magnetic>
          <Magnetic>
            <Link
              href="/contact"
              className="block rounded-sm border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:border-white/60"
            >
              Contact Us
            </Link>
          </Magnetic>
        </motion.div>
      </motion.div>
    </div>
  );
}
