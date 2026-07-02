"use client";

import { useState, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { motion } from "framer-motion";

const labelTransition = { duration: 0.18 };

function useFloatingState() {
  const [focused, setFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  const active = focused || hasValue;
  return { focused, setFocused, hasValue, setHasValue, active };
}

type FloatingInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export function FloatingInput({ label, id, required, ...props }: FloatingInputProps) {
  const { focused, setFocused, setHasValue, active } = useFloatingState();

  return (
    <div className="relative">
      <input
        id={id}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          setFocused(false);
          setHasValue(e.target.value.length > 0);
        }}
        onChange={(e) => setHasValue(e.target.value.length > 0)}
        className="w-full border-b-2 border-blue-900/15 bg-transparent px-1 pb-2.5 pt-7 text-sm text-blue-900 outline-none transition-colors"
        {...props}
      />
      <motion.label
        htmlFor={id}
        animate={{
          top: active ? "0.15rem" : "1.15rem",
          fontSize: active ? "0.7rem" : "0.875rem",
          color: focused ? "var(--color-orange-600)" : "rgba(20,33,61,0.5)",
        }}
        transition={labelTransition}
        className="pointer-events-none absolute left-1 font-medium"
      >
        {label}
        {required ? " *" : ""}
      </motion.label>
      <motion.span
        initial={false}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-orange-500"
      />
    </div>
  );
}

type FloatingTextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
};

export function FloatingTextarea({ label, id, required, ...props }: FloatingTextareaProps) {
  const { focused, setFocused, setHasValue, active } = useFloatingState();

  return (
    <div className="relative">
      <textarea
        id={id}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          setFocused(false);
          setHasValue(e.target.value.length > 0);
        }}
        onChange={(e) => setHasValue(e.target.value.length > 0)}
        className="w-full resize-none border-b-2 border-blue-900/15 bg-transparent px-1 pb-2.5 pt-7 text-sm text-blue-900 outline-none transition-colors"
        {...props}
      />
      <motion.label
        htmlFor={id}
        animate={{
          top: active ? "0.15rem" : "1.15rem",
          fontSize: active ? "0.7rem" : "0.875rem",
          color: focused ? "var(--color-orange-600)" : "rgba(20,33,61,0.5)",
        }}
        transition={labelTransition}
        className="pointer-events-none absolute left-1 font-medium"
      >
        {label}
        {required ? " *" : ""}
      </motion.label>
      <motion.span
        initial={false}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-orange-500"
      />
    </div>
  );
}
