"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealCardProps = {
  children: ReactNode;
  index?: number;
  className?: string;
};

export default function RevealCard({
  children,
  index = 0,
  className,
}: RevealCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.21, 0.47, 0.32, 0.98] as const,
      }}
      whileHover={{ y: -4 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
