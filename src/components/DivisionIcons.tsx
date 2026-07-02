"use client";

import { motion } from "framer-motion";

const pathTransition = { duration: 1, ease: [0.65, 0, 0.35, 1] as const };

function AnimatedPath({ d }: { d: string }) {
  return (
    <motion.path
      d={d}
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={pathTransition}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

const iconPaths: Record<string, string[]> = {
  "sanduff-oil-gas": ["M12 3c0 0-6 7.5-6 11.5a6 6 0 0012 0C18 10.5 12 3 12 3z"],
  "northoak-global-investment": [
    "M3 7h10v8H3z",
    "M13 11h4l3 3v1h-7z",
    "M6.5 19.8a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6z",
    "M17 19.8a1.8 1.8 0 100-3.6 1.8 1.8 0 000 3.6z",
  ],
  "suncity-integrated-resources": [
    "M5 21V6a1 1 0 011-1h5v16",
    "M11 21V10a1 1 0 011-1h6a1 1 0 011 1v11",
  ],
  "zaina-nigeria": ["M7 21V4", "M4 21h7", "M7 6h11v4", "M7 10h6"],
  "mudango-computers": [
    "M7 7h10v10H7z",
    "M9 3v3M13 3v3M9 18v3M13 18v3M3 9h3M3 13h3M18 9h3M18 13h3",
  ],
};

const fallbackPaths = iconPaths["sanduff-oil-gas"];

export function DivisionIcon({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const paths = iconPaths[slug] ?? fallbackPaths;
  return (
    <svg viewBox="0 0 24 24" className={className}>
      {paths.map((d) => (
        <AnimatedPath key={d} d={d} />
      ))}
    </svg>
  );
}
