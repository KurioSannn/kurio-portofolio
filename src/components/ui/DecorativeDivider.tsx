import React from "react";

export interface DecorativeDividerProps {
  motif?: "star" | "diamond" | "crystal";
  useKenneyAsset?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function DecorativeDivider({
  size = "md",
  className = "",
}: DecorativeDividerProps) {
  const widthClasses = {
    sm: "max-w-xs",
    md: "max-w-md",
    lg: "max-w-xl",
  }[size];

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={`relative w-full mx-auto my-6 h-px bg-gradient-to-r from-transparent via-slate-900/15 to-transparent ${widthClasses} ${className}`}
    />
  );
}
