import React from "react";

export type FrameModel =
  | "primary"
  | "secondary"
  | "card"
  | "scroll"
  | "gothic"
  | "grand";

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
  variant = "primary",
  glow = false,
  as: Component = "div",
  className = "",
  children,
  useKenneyBorder: _useKenneyBorder,
  corners: _corners,
  innerStroke: _innerStroke,
  model: _model,
  ...props
}: FantasyFrameProps) {
  void _useKenneyBorder;
  void _corners;
  void _innerStroke;
  void _model;

  const isMinimal = variant === "minimal";

  return (
    <Component
      className={`
        relative overflow-hidden rounded-[26px]
        ${isMinimal ? "bg-[var(--color-bg-solid-card)] border border-[var(--color-border-subtle)]" : "ios-glass"}
        ${glow ? "shadow-[var(--glass-specular),var(--shadow-glass-md)]" : ""}
        ${className}
      `}
      {...props}
    >
      <div className="relative z-[1] h-full">{children}</div>
    </Component>
  );
}
