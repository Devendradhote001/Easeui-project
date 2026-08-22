import { cva, type VariantProps } from "class-variance-authority";
import React from "react";
import { cn } from "@/libs/utils";

const tooltipVariants = cva(
  "absolute z-50 whitespace-nowrap rounded-md text-sm font-medium shadow-md opacity-0 pointer-events-none transition-opacity duration-200 group-hover:opacity-100",
  {
    variants: {
      variant: {
        dark: "bg-slate-900 text-white",
        light: "border bg-[var(--color-bg)] text-[var(--color-text)] border-[var(--color-border)]",
        outline: "border bg-transparent text-[var(--color-text)] border-[var(--color-border)] backdrop-blur-sm",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-3 py-1 text-sm",
        lg: "px-4 py-2 text-base",
      },
      placement: {
        top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
        bottom: "left-1/2 top-full mt-2 -translate-x-1/2",
        left: "right-full top-1/2 mr-2 -translate-y-1/2",
        right: "left-full top-1/2 ml-2 -translate-y-1/2",
      },
    },
    defaultVariants: {
      variant: "dark",
      size: "md",
      placement: "top",
    },
  }
);

interface TooltipProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "content">,
    VariantProps<typeof tooltipVariants> {
  content: React.ReactNode;
  children: React.ReactNode;
}

const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  ({ content, children, className, variant, size, placement, ...props }, ref) => {
    return (
      <div ref={ref} className="group relative inline-flex" {...props}>
        {children}
        <div role="tooltip" className={cn(tooltipVariants({ variant, size, placement }), className)}>
          {content}
        </div>
      </div>
    );
  }
);

Tooltip.displayName = "Tooltip";

export { Tooltip, tooltipVariants };
