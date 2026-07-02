"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { Division } from "@/lib/divisions";
import DivisionLogo from "@/components/DivisionLogo";

type TiltTabProps = {
  division: Division;
  active: boolean;
  progressKey: number;
  progressRunning: boolean;
  durationMs: number;
  onSelect: () => void;
};

export default function TiltTab({
  division,
  active,
  progressKey,
  progressRunning,
  durationMs,
  onSelect,
}: TiltTabProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 250, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 250, damping: 20 });

  function handleMouseMove(e: MouseEvent<HTMLButtonElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 10);
    rotateX.set(-py * 10);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      data-cursor-hover
      onClick={onSelect}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 700 }}
      className={`relative w-full overflow-hidden rounded-md border px-5 py-4 text-left transition-colors duration-300 ${
        active
          ? "border-transparent text-white"
          : "border-white/10 bg-white/5 text-white hover:border-white/25 hover:bg-white/[0.08]"
      }`}
    >
      {active && (
        <motion.div
          layoutId="active-tab-bg"
          transition={{ type: "spring", stiffness: 350, damping: 32 }}
          className={`absolute inset-0 bg-gradient-to-br ${division.gradient}`}
        />
      )}

      <div className="relative z-10 flex items-center gap-4">
        <DivisionLogo
          division={division}
          size={28}
          iconClassName={`h-6 w-6 shrink-0 ${
            active ? "text-white" : "text-orange-400"
          }`}
        />
        <div>
          <p
            className={`text-[11px] font-semibold uppercase tracking-wide ${
              active ? "text-white/70" : "text-orange-400"
            }`}
          >
            {division.sector}
          </p>
          <p className="mt-0.5 text-sm font-bold">{division.name}</p>
        </div>
      </div>

      <div className="relative z-10 mt-3 h-0.5 w-full overflow-hidden rounded-full bg-white/10">
        {active && (
          <motion.div
            key={progressKey}
            initial={{ width: "0%" }}
            animate={{ width: progressRunning ? "100%" : "0%" }}
            transition={{
              duration: progressRunning ? durationMs / 1000 : 0.2,
              ease: "linear",
            }}
            className="h-full bg-white/80"
          />
        )}
      </div>
    </motion.button>
  );
}
