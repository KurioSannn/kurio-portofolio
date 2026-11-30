import React from "react";

export interface SceneOverlayProps {
  active?: boolean;
  variant?: "dark" | "vignette" | "atmospheric";
  onClick?: () => void;
  className?: string;
  children?: React.ReactNode;
}

export function SceneOverlay({
  active = true,
  variant = "dark",
  onClick,
  className = "",
  children,
}: SceneOverlayProps) {
  if (!active) return null;

  const variantClasses = {
    dark: "bg-[var(--color-bg-primary)]/85 backdrop-blur-sm",
    vignette: "bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(10,16,28,0.85)_100%)]",
    atmospheric: "bg-gradient-to-b from-[var(--color-bg-primary)]/40 via-transparent to-[var(--color-bg-primary)]/90",
  }[variant];

  return (
    <div
      onClick={onClick}
      className={`
        fixed inset-0 z-[var(--z-overlay)] transition-opacity duration-300
        ${variantClasses}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
