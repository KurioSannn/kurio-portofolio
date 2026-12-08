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
    <header className={`scene-heading flex flex-col ${alignClasses} ${className}`}>
      {chapter && (
        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-accent-interactive)] mb-2.5">
          {chapter}
        </span>
      )}

      <h1 className="text-display font-display text-[var(--color-text-primary)]">
        {title}
      </h1>

      {subtitle && (
        <p className="mt-3 text-body-lg text-[var(--color-text-secondary)] max-reading-line leading-relaxed">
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
