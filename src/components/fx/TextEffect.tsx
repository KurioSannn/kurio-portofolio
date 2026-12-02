"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface TextEffectProps {
  children: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  stagger?: number;
  reducedMotion?: boolean;
  highlightWords?: string[];
  highlightClassName?: string;
}

/**
 * Editorial word-by-word text reveal built with Motion.
 * Respects reducedMotion cleanly with zero layout shift.
 */
export function TextEffect({
  children,
  as = "p",
  className = "",
  delay = 0,
  stagger = 0.045,
  reducedMotion = false,
  highlightWords = [],
  highlightClassName = "text-[#0066cc]",
}: TextEffectProps) {
  const systemReduced = useReducedMotion();
  const words = children.trim().split(/\s+/);
  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  const content = words.map((word, index) => {
    const clean = word.replace(/[.,!?;:]/g, "").toLowerCase();
    const isHighlighted = highlightSet.has(clean);

    if (reducedMotion || systemReduced) {
      return (
        <span
          key={`${word}-${index}`}
          className={isHighlighted ? highlightClassName : undefined}
        >
          {word}
          {index < words.length - 1 ? " " : ""}
        </span>
      );
    }

    return (
      <React.Fragment key={`${word}-${index}`}>
        <motion.span
          initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.5,
            delay: delay + index * stagger,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`inline-block will-change-[transform,opacity,filter] ${
            isHighlighted ? highlightClassName : ""
          }`}
        >
          {word}
        </motion.span>
        {index < words.length - 1 ? " " : ""}
      </React.Fragment>
    );
  });

  const Tag = as;
  return <Tag className={className}>{content}</Tag>;
}
