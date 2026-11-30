import React from "react";

export type FrameModel =
  | "primary"   // Model 024 - Ornate square frame
  | "secondary" // Model 001 - Clean corner frame
  | "card"      // Model 015 - Diamond corner notch
  | "scroll"    // Model 004 - Parchment / lore plate
  | "gothic"    // Model 026 - Fantasy pointed arch
  | "grand";    // Model 028 - Master modal / event frame

export interface FantasyFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  model?: FrameModel;
  variant?: "primary" | "secondary" | "card" | "minimal";
  useKenneyBorder?: boolean;
  glow?: boolean;
  corners?: boolean;
  innerStroke?: boolean;
  as?: "div" | "section" | "article" | "aside";
}

export function FantasyFrame({
  model,
  variant = "primary",
  useKenneyBorder = true,
  glow = false,
  corners = true,
  innerStroke = true,
  as: Component = "div",
  className = "",
  children,
  ...props
}: FantasyFrameProps) {
  // Determine effective model
  const effectiveModel: FrameModel = model || (variant === "card" ? "card" : variant === "secondary" ? "secondary" : "primary");
  const isMinimal = variant === "minimal";

  const modelBorderClasses: Record<FrameModel, string> = {
    primary: "kenney-border-primary",
    secondary: "kenney-border-secondary",
    card: "kenney-border-card",
    scroll: "kenney-border-scroll",
    gothic: "kenney-border-gothic",
    grand: "kenney-border-grand",
  };

  return (
    <Component
      className={`
        relative overflow-hidden
        ${
          !useKenneyBorder || isMinimal
            ? `
              bg-[var(--color-bg-surface-translucent)] border border-[var(--color-border-subtle)] rounded-[var(--radius-card)]
            `
            : "bg-[var(--color-bg-surface-translucent)] shadow-[var(--shadow-fantasy-panel)]"
        }
        ${glow ? "shadow-[0_0_32px_rgba(215,182,111,0.3)]" : ""}
        ${className}
      `}
      {...props}
    >
      {/* Kenney 9-slice border stays separate from the content tint. */}
      {useKenneyBorder && !isMinimal && (
        <div
          aria-hidden="true"
          className={`
            pointer-events-none absolute inset-0 z-[2]
            ${modelBorderClasses[effectiveModel]}
          `}
        />
      )}

      {/* Kenney corner crop for the minimal frame treatment. */}
      {(!useKenneyBorder || isMinimal) && corners && (
        <>
          <span aria-hidden="true" className="kenney-frame-corner kenney-frame-corner--top-left top-0 left-0" />
          <span aria-hidden="true" className="kenney-frame-corner kenney-frame-corner--top-right top-0 right-0" />
          <span aria-hidden="true" className="kenney-frame-corner kenney-frame-corner--bottom-left bottom-0 left-0" />
          <span aria-hidden="true" className="kenney-frame-corner kenney-frame-corner--bottom-right bottom-0 right-0" />
        </>
      )}

      {/* Subtle Inner Line */}
      {innerStroke && !useKenneyBorder && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[3px] border border-[var(--color-border-subtle)] rounded-[calc(var(--radius-card)-3px)] opacity-50 z-[2]"
        />
      )}

      {/* Content Container */}
      <div className={`relative z-[1] ${useKenneyBorder && !isMinimal ? "p-5 sm:p-7" : ""}`}>
        {children}
      </div>
    </Component>
  );
}
