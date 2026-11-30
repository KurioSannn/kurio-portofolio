import React from "react";

export interface DecorativeDividerProps {
  motif?: "star" | "diamond" | "crystal";
  useKenneyAsset?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function DecorativeDivider({
  motif = "star",
  useKenneyAsset = true,
  size = "md",
  className = "",
}: DecorativeDividerProps) {
  const widthClasses = {
    sm: "max-w-xs",
    md: "max-w-md",
    lg: "max-w-xl",
  }[size];

  const motifAssets = {
    star: "/ui/dividers/divider-fade-005.png",
    diamond: "/ui/dividers/divider-fade-004.png",
    crystal: "/ui/dividers/divider-fade-003.png",
  } satisfies Record<NonNullable<DecorativeDividerProps["motif"]>, string>;

  if (useKenneyAsset) {
    const armStyle = { backgroundImage: `url("${motifAssets[motif]}")` };

    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        className={`relative flex items-center justify-center w-full mx-auto my-7 gap-1 ${widthClasses} ${className}`}
      >
        <span aria-hidden="true" className="kenney-divider-arm" style={armStyle} />
        <span aria-hidden="true" className="kenney-divider-arm kenney-divider-arm--mirrored" style={armStyle} />
      </div>
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={`relative w-full mx-auto my-6 h-px bg-[var(--color-border-medium)] ${widthClasses} ${className}`}
    />
  );
}
