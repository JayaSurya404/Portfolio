import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", icon, children, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]";

    const variantStyles = {
      primary:
        "bg-accent-cyan text-[#080B12] hover:bg-accent-cyan/90 font-semibold shadow-[0_0_20px_rgba(99,230,255,0.25)] hover:shadow-[0_0_25px_rgba(99,230,255,0.4)]",
      secondary:
        "bg-surface-elevated text-foreground hover:bg-surface-secondary border border-surface-border hover:border-accent-cyan/30",
      outline:
        "border border-surface-border hover:border-accent-cyan text-foreground/90 hover:text-accent-cyan bg-transparent",
      ghost:
        "text-muted hover:text-foreground hover:bg-surface-secondary/50",
    };

    const sizeStyles = {
      sm: "h-8 px-3 text-xs gap-1.5",
      md: "h-10 px-4 text-sm gap-2",
      lg: "h-12 px-6 text-base gap-2.5",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...props}
      >
        {children}
        {icon && <span className="inline-flex shrink-0">{icon}</span>}
      </button>
    );
  }
);

Button.displayName = "Button";
