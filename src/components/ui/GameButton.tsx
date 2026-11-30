import React from "react";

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
    sm: "min-h-9 px-4 py-2 text-xs",
    md: "min-h-11 px-5 py-2.5 text-sm",
    lg: "min-h-12 px-6 py-3 text-sm",
  }[size];
  const variantClasses = {
    primary: "border-[#d5b778] bg-[#e7c98d] text-[#263a36] shadow-[0_8px_24px_rgba(9,31,31,.22)] hover:bg-[#f3dca9]",
    secondary: "border-[rgba(222,205,163,.52)] bg-[rgba(26,52,56,.83)] text-[#fff5de] hover:bg-[rgba(37,73,75,.95)]",
    minimal: "border-transparent bg-transparent text-[#f3d18b] hover:bg-white/10",
  }[variant];

  return (
    <button
      disabled={disabled || isLoading}
      className={`
        group relative inline-flex items-center justify-center rounded-[10px] border font-sans font-semibold
        transition-[background-color,border-color,box-shadow] duration-200
        cursor-pointer select-none
        disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none
        focus-visible:outline-2 focus-visible:outline-[var(--color-accent-gold)] focus-visible:outline-offset-2
        ${sizeClasses}
        ${variantClasses}
        ${className}
      `}
      {...props}
    >
      {/* Button Content */}
      <span className="relative z-[1] flex items-center gap-2.5">
        {isLoading ? (
          <span className="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
        ) : (
          leftIcon && <span className="opacity-80 group-hover:opacity-100 transition-opacity">{leftIcon}</span>
        )}

        <span>{children}</span>

        {!isLoading && rightIcon && (
          <span className="opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
            {rightIcon}
          </span>
        )}
      </span>
    </button>
  );
}
