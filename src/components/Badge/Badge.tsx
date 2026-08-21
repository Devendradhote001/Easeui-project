import React, { useEffect, useRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import { entranceAnimations } from "@/libs/animations/entranceAnimation";
import { hoverAnimations } from "@/libs/animations/hoverAnimation";

const badgeVariants = cva(
  "inline-flex items-center justify-center font-medium transition-colors select-none",
  {
    variants: {
      variant: {
        default: "bg-stone-100 text-stone-800 dark:bg-stone-800 dark:text-stone-200",
        primary: "bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300 border border-orange-200 dark:border-orange-900",
        secondary: "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-900",
        peach: "bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold shadow-xs shadow-orange-500/20",
        success: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
        warning: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
        destructive: "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300",
        outline: "border border-stone-300 text-stone-700 bg-transparent dark:border-stone-700 dark:text-stone-300",
      },
      size: {
        sm: "px-2 py-0.5 text-xs gap-1",
        md: "px-2.5 py-1 text-xs gap-1.5",
        lg: "px-3.5 py-1.5 text-sm gap-2",
      },
      rounded: {
        default: "rounded-lg",
        pill: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      rounded: "pill",
    },
  }
);

const dotColors: Record<string, string> = {
  default: "bg-stone-500",
  primary: "bg-orange-600",
  secondary: "bg-amber-600",
  peach: "bg-white",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  destructive: "bg-red-500",
  outline: "bg-stone-400",
};

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean;
  pulse?: boolean;
  animation?: keyof typeof entranceAnimations;
  hoverAnimation?: keyof typeof hoverAnimations;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      variant = "default",
      size = "md",
      rounded = "pill",
      dot = false,
      pulse = false,
      animation = "none",
      hoverAnimation = "none",
      children,
      ...props
    },
    ref
  ) => {
    const badgeRef = useRef<HTMLSpanElement | null>(null);

    useEffect(() => {
      if (!badgeRef.current || animation === "none") return;
      entranceAnimations[animation]?.(badgeRef.current);
    }, [animation]);

    const handleMouseEnter = () => {
      if (!badgeRef.current || hoverAnimation === "none") return;
      hoverAnimations[hoverAnimation]?.(badgeRef.current);
    };

    const activeVariant = variant || "default";

    return (
      <span
        ref={(node) => {
          badgeRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLSpanElement | null>).current = node;
        }}
        onMouseEnter={handleMouseEnter}
        className={cn(badgeVariants({ variant, size, rounded }), className)}
        {...props}
      >
        {dot && (
          <span className="relative flex h-2 w-2">
            {pulse && (
              <span
                className={cn(
                  "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
                  dotColors[activeVariant] || "bg-orange-500"
                )}
              />
            )}
            <span
              className={cn(
                "relative inline-flex rounded-full h-2 w-2",
                dotColors[activeVariant] || "bg-orange-500"
              )}
            />
          </span>
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";
