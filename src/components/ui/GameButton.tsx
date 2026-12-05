import React from "react";
import { GlassSheen } from "@/components/fx/GlassOptics";

export interface GameButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "minimal";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export function GameButton({
  variant = "primary",
  size = "md",
  isLoading = false,
  leftIcon,
  rightIcon,
  disabled,
  children,
  className = "",
  ...props
}: GameButtonProps) {
  const sizeClasses = {
    sm: "min-h-9 px-4 py-1.5 text-xs",
    md: "min-h-11 px-5 py-2.5 text-sm",
    lg: "min-h-12 px-6 py-3 text-sm",
  }[size];

  const variantClasses = {
    primary:
      "border-transparent bg-[var(--color-cta-bg)] text-[var(--color-cta-text)] shadow-[var(--shadow-blue-cta)] hover:bg-[var(--color-cta-hover-bg)] hover:text-[var(--color-cta-hover-text)]",
    secondary:
      "border-[var(--glass-border-rim)] bg-[var(--glass-bg-regular)] text-[var(--color-text-primary)] shadow-[var(--glass-specular),var(--shadow-glass-sm)] backdrop-blur-xl hover:bg-[var(--color-bg-solid-card)] hover:text-[var(--color-accent-interactive)]",
    minimal:
      "border-transparent bg-transparent text-[var(--color-accent-interactive)] hover:bg-[var(--color-google-blue-tint)] hover:text-[var(--color-text-primary)]",
  }[variant];

  return (
    <button
      disabled={disabled || isLoading}
      className={`
        group relative inline-flex items-center justify-center rounded-full border font-sans font-semibold
        transition-[background-color,border-color,box-shadow,transform,color] duration-200
        cursor-pointer select-none active:scale-[0.98]
        disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none
        focus-visible:outline-2 focus-visible:outline-[var(--color-google-blue)] focus-visible:outline-offset-2
        ${sizeClasses}
        ${variantClasses}
        ${variant === "primary" ? "studio-button-primary liquid-glass" : variant === "secondary" ? "studio-button-secondary liquid-glass" : ""}
        ${className}
      `}
      {...props}
    >
      {variant !== "minimal" && <GlassSheen />}
      <span className="relative z-[1] flex items-center gap-2">
        {isLoading ? (
          <span className="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
        ) : (
          leftIcon && <span aria-hidden="true" className="opacity-90 group-hover:opacity-100 transition-opacity">{leftIcon}</span>
        )}
        <span>{children}</span>
        {!isLoading && rightIcon && (
          <span aria-hidden="true" className="opacity-90 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
            {rightIcon}
          </span>
        )}
      </span>
    </button>
  );
}
