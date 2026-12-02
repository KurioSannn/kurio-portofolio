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
        ${isMinimal ? "bg-white/80 border border-slate-900/[0.08]" : "ios-glass"}
        ${glow ? "shadow-[inset_0_1px_0_#ffffff,0_22px_54px_-12px_rgba(37,99,235,0.14),0_0_0_1px_rgba(15,35,85,0.08)]" : ""}
        ${className}
      `}
      {...props}
    >
      <div className="relative z-[1] h-full">{children}</div>
    </Component>
  );
}
