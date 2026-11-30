import React from "react";
import { DecorativeDivider } from "./DecorativeDivider";

export interface SceneTitleProps {
  chapter?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  withDivider?: boolean;
  className?: string;
}

export function SceneTitle({
  chapter,
  title,
  subtitle,
  align = "left",
  withDivider = false,
  className = "",
}: SceneTitleProps) {
  const alignClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  }[align];

  return (
    <header className={`flex flex-col ${alignClasses} ${className}`}>
      {chapter && (
        <div className="flex items-center gap-2 mb-2 text-micro font-medium text-[var(--color-accent-gold)] tracking-[0.25em] uppercase">
          <span className="inline-block w-4 h-[1px] bg-[var(--color-accent-gold)] opacity-70" />
          <span>{chapter}</span>
          <span className="inline-block w-4 h-[1px] bg-[var(--color-accent-gold)] opacity-70" />
        </div>
      )}

      <h2 className="text-display font-display text-[var(--color-text-primary)]">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-3 text-body text-[var(--color-text-secondary)] max-reading-line leading-relaxed">
          {subtitle}
        </p>
      )}

      {withDivider && (
        <div className="w-full mt-4">
          <DecorativeDivider size="sm" />
        </div>
      )}
    </header>
  );
}
