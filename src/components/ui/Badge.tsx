import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "cyan" | "violet" | "emerald" | "surface" | "outline";
  size?: "sm" | "md";
}

export function Badge({
  children,
  variant = "surface",
  size = "sm",
  className,
  ...props
}: BadgeProps) {
  const variantStyles = {
    cyan: "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/25",
    violet: "bg-accent-violet/10 text-accent-violet border-accent-violet/25",
    emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25",
    surface: "bg-surface-secondary text-foreground/80 border-surface-border",
    outline: "border-surface-border text-muted hover:text-foreground",
  };

  const sizeStyles = {
    sm: "text-xs px-2.5 py-0.5",
    md: "text-xs sm:text-sm px-3 py-1",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center font-mono font-medium rounded-full border transition-colors",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
